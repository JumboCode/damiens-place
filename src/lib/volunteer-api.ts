/**
 * volunteer-api.ts
 *
 * Fetches volunteer profiles and logs volunteers out without throwing
 *
 * Author: William, Jeremiah, Abby
 * Date created: 15 November 2026
 */
export type Volunteer = {
  id: string;
  status: "ACTIVE" | "INACTIVE";
  firstName: string;
  lastName: string;
  email: string;
  cellPhone: string;
  homePhone: string | null;
  photoUrl: string | null;
  photoConsent: boolean;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelationship: string | null;
  positions: { id: string; name: string }[];
  totalMinutes: number;
};

export type VolunteerResult =
  | { ok: true; volunteer: Volunteer }
  | { ok: false; message: string; notFound: boolean };

/**
 * GET a volunteer's profile using their encoded id
 * returns the profile on success or a message on failure, including fetch and
 * json parsing failures. notFound only triggered by 404
 */
export async function fetchVolunteer(id: string): Promise<VolunteerResult> {
  let notFound = false;

  try {
    const response = await fetch(`/api/volunteers/${encodeURIComponent(id)}`, {
      method: "GET",
    });
    notFound = response.status === 404;
    const data = await response.json();

    if (response.ok) {
      return { ok: true, volunteer: data.volunteer };
    }

    return {
      ok: false,
      message:
        typeof data?.error === "string"
          ? data.error
          : "Unable to load volunteer.",
      notFound,
    };
  } catch {
    return { ok: false, message: "Unable to load volunteer.", notFound };
  }
}

/**
 * POST to the volunteer logout endpoint.
 * Returns true for a 2xx response and false for any other response or failed
 * fetch. Never throws.
 */
export async function logoutVolunteer(): Promise<boolean> {
  try {
    const response = await fetch("/api/auth/volunteer/logout", {
      method: "POST",
    });
    return response.ok;
  } catch {
    return false;
  }
}

export type LogHoursInput = {
  date: string;
  startTime: string;
  endTime: string;
  positionId: string;
  notes: string;
};

export type LogHoursResult = { ok: true } | { ok: false; message: string };

/**
 * logHours
 *
 * helps log hours from the form by POSTing the data
 *
 * @param id: volunteer id
 * @param input: the details of the hour log, including date, start and end times, position, and optional notes
 *
 * @returns ok:true *if* the POST is successful
 * @returns ok:false *if* the POST is unsuccessful, along with an error message
 *
 * Addition by Rim and Nirvaan 12/2/2026
 */
export async function logHours(
  id: string,
  input: LogHoursInput,
): Promise<LogHoursResult> {
  try {
    const response = await fetch(
      `/api/volunteers/${encodeURIComponent(id)}/hour-logs`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: input.date,
          startTime: input.startTime,
          endTime: input.endTime,
          positionId: input.positionId,
          notes: input.notes.trim() === "" ? null : input.notes,
        }),
      },
    );

    if (response.status === 201) {
      return { ok: true };
    }
    if (response.status === 400) {
      const body = await response.json();
      return { ok: false, message: body.error };
    }
  } catch {
    return { ok: false, message: "Could not log hours." };
  }

  // return error for 500 or failed fetch
  return { ok: false, message: "Could not log hours." };
}

export type HourLog = {
  id: string;
  positionId: string;
  position: { name: string };
  startsAt: string;
  endsAt: string;
  minutes: number;
  notes: string | null;
};

export type HourHistoryResult =
  | {
      ok: true;
      hourLogs: HourLog[];
      totalMinutes: number;
      monthMinutes: number;
    }
  | { ok: false; message: string; notFound?: boolean };

/**
 * GET a volunteer's hour history using their encoded id
 * returns the hour history on success or a message on failure, including fetch and
 * json parsing failures. notFound only triggered by 404
 */
export async function fetchHourHistory(
  id: string,
  month?: string,
): Promise<HourHistoryResult> {
  let notFound = false;

  try {
    const monthQuery = month ? `?month=${encodeURIComponent(month)}` : "";
    const response = await fetch(
      `/api/volunteers/${encodeURIComponent(id)}/hour-history${monthQuery}`,
      {
        method: "GET",
      },
    );
    notFound = response.status === 404;
    const data = await response.json();

    if (response.ok) {
      return {
        ok: true,
        hourLogs: data.hourLogs,
        totalMinutes: data.totalMinutes,
        monthMinutes: data.monthMinutes,
      };
    }

    return {
      ok: false,
      message:
        typeof data?.error === "string"
          ? data.error
          : "Unable to load hour history.",
      notFound,
    };
  } catch {
    return {
      ok: false,
      message: "Unable to load hour history.",
      notFound: false,
    };
  }
}

/**
 * editHourLog
 *
 * PATCHES the edits to logHours
 *
 * @param id: volunteer id
 * @param input: the details of the hour log, including date, start and end times, position, and optional notes
 * @param logId: id for the login
 *
 * @returns ok:true *if* the PATCH is successful
 * @returns ok:false *if* the PATCH is unsuccessful, along with an error message
 *
 * Authors: Rim and Nirvaan 12/2/2026
 */ export async function editHourLog(
  id: string,
  logId: string,
  input: LogHoursInput,
): Promise<LogHoursResult> {
  try {
    const response = await fetch(
      `/api/volunteers/${encodeURIComponent(id)}/hour-logs/${encodeURIComponent(logId)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: input.date,
          startTime: input.startTime,
          endTime: input.endTime,
          positionId: input.positionId,
          notes: input.notes.trim() === "" ? null : input.notes,
        }),
      },
    );

    if (response.status === 200) {
      return { ok: true };
    }
    if (response.status === 400 || response.status == 404) {
      const body = await response.json();
      return { ok: false, message: body.error };
    }
  } catch {
    return { ok: false, message: "Could not update hours." };
  }

  // return error for 500 or failed fetch
  return { ok: false, message: "Could not update hours." };
}
