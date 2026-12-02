/**
 * hour-log.ts
 *
 * helper to normalize the data inside the POST and PATCH requests for hours logged
 *
 * Authors: Nirvaan Govind and Adrien Tabor
 */

import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import {
  formatPantry,
  pantryDateTimeToUtc,
  pantryMonthRange,
} from "./time-conversion";

type HourLogResult =
  | {
      data: {
        positionId: string;
        startsAt: Date;
        endsAt: Date;
        minutes: number;
        notes: string | null;
      };
    }
  | { error: string };

export const HOUR_LOG_SELECT = {
  id: true,
  positionId: true,
  position: { select: { name: true } },
  startsAt: true,
  endsAt: true,
  minutes: true,
  notes: true,
} satisfies Prisma.HourLogSelect;

export type HourLogEditSnapshot = {
  positionId: string;
  position: { name: string };
  startsAt: Date;
  endsAt: Date;
  notes: string | null;
};

export type HourLogChange = {
  field: string;
  previous: string;
  updated: string;
};

/**
 * Lists the user-editable fields that changed between two saved hour entries.
 */
export function describeHourLogChanges(
  before: HourLogEditSnapshot,
  after: HourLogEditSnapshot,
): HourLogChange[] {
  const [previousDate, previousStartTime] = formatPantry(before.startsAt).split(
    " ",
  );
  const [updatedDate, updatedStartTime] = formatPantry(after.startsAt).split(
    " ",
  );
  const previousEndTime = formatPantry(before.endsAt).split(" ")[1];
  const updatedEndTime = formatPantry(after.endsAt).split(" ")[1];
  const changes: HourLogChange[] = [];

  if (previousDate !== updatedDate) {
    changes.push({
      field: "Date",
      previous: previousDate,
      updated: updatedDate,
    });
  }
  if (previousStartTime !== updatedStartTime) {
    changes.push({
      field: "Start time",
      previous: previousStartTime,
      updated: updatedStartTime,
    });
  }
  if (previousEndTime !== updatedEndTime) {
    changes.push({
      field: "End time",
      previous: previousEndTime,
      updated: updatedEndTime,
    });
  }
  if (before.positionId !== after.positionId) {
    changes.push({
      field: "Position",
      previous: before.position.name,
      updated: after.position.name,
    });
  }
  if (before.notes !== after.notes) {
    changes.push({
      field: "Notes",
      previous: before.notes || "None",
      updated: after.notes || "None",
    });
  }

  return changes;
}

/**
 * Validates the request body shared by the POST and PATCH hour-log endpoints.
 *
 * @param body - The parsed JSON request body.
 * @returns The cleaned values to save, including UTC timestamps and calculated
 * minutes, or an error naming the invalid field.
 */
export function validateHourLogFields(body: unknown): HourLogResult {
  // Check that the body is a JSON object.
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { error: "body must be a plain object" };
  }

  // Reject any unexpected fields.
  const allowedFields = ["date", "startTime", "endTime", "positionId", "notes"];
  for (const field of Object.keys(body)) {
    if (!allowedFields.includes(field)) {
      return { error: `Unexpected field: ${field}` };
    }
  }

  const { date, startTime, endTime, positionId, notes } = body as Record<
    string,
    unknown
  >;

  // Check the date separately using noon pantry time.
  if (typeof date !== "string" || !pantryDateTimeToUtc(date, "12:00")) {
    return { error: "date must be a valid date in YYYY-MM-DD format" };
  }

  // Check the start time and convert it to UTC.
  const startsAt =
    typeof startTime === "string" ? pantryDateTimeToUtc(date, startTime) : null;
  if (!startsAt) {
    return { error: "startTime must be a valid time in HH:MM format" };
  }

  // Check the end time and convert it to UTC.
  const endsAt =
    typeof endTime === "string" ? pantryDateTimeToUtc(date, endTime) : null;
  if (!endsAt) {
    return { error: "endTime must be a valid time in HH:MM format" };
  }

  // Check that the position ID is a non-blank string.
  if (typeof positionId !== "string" || positionId.trim() === "") {
    return { error: "positionId must be a non-empty string" };
  }

  // Check the type of the optional notes.
  if (notes !== undefined && notes !== null && typeof notes !== "string") {
    return { error: "notes must be a string or null" };
  }

  // Check that the shift ends after it starts.
  if (endsAt.getTime() <= startsAt.getTime()) {
    return { error: "endTime must be after startTime" };
  }

  // Check that the shift has already started.
  if (startsAt.getTime() > Date.now()) {
    return { error: "date and startTime cannot be in the future" };
  }

  // Calculate elapsed minutes and clean the text fields.
  return {
    data: {
      positionId: positionId.trim(),
      startsAt,
      endsAt,
      minutes: Math.floor((endsAt.getTime() - startsAt.getTime()) / 60_000),
      notes: typeof notes === "string" ? notes.trim() || null : null,
    },
  };
}

/**
 * getHourHistory
 *
 * Retrieves a volunteer's hour logs and calculates all-time
 * and optional monthly totals.
 *
 * @param volunteerId - The ID of the volunteer.
 * @param month - An optional month in YYYY-MM format, or null.
 * @returns Hour logs and totals, or an error for an invalid month.
 */
export async function getHourHistory(
  volunteerId: string,
  month: string | null,
) {
  // Convert the requested month into a date range.
  let range = null;

  if (month !== null) {
    range = pantryMonthRange(month);
  }

  // Reject months that aren't in YYYY-MM format.
  if (month !== null && !range) {
    return { error: "Invalid month." };
  }

  // Filter by volunteer ID and, if provided, by month.
  const where: Prisma.HourLogWhereInput = {
    volunteerId: volunteerId,
    ...(range && {
      startsAt: {
        gte: range.start,
        lt: range.end,
      },
    }),
  };

  // Retrieve the volunteer's hour logs, newest first.
  const hourLogs = await prisma.hourLog.findMany({
    where,
    select: HOUR_LOG_SELECT,
    orderBy: { startsAt: "desc" },
  });
  // Calculate the volunteer's total minutes across all months.
  const allTime = await prisma.hourLog.aggregate({
    where: { volunteerId },
    _sum: { minutes: true },
  });

  const totalMinutes = allTime._sum.minutes ?? 0;

  // Calculate minutes for the selected month, if one was provided.
  const monthTotal = range
    ? await prisma.hourLog.aggregate({
        where,
        _sum: { minutes: true },
      })
    : null;

  const monthMinutes = monthTotal ? (monthTotal._sum.minutes ?? 0) : null;

  return {
    hourLogs,
    totalMinutes,
    monthMinutes,
  };
}
