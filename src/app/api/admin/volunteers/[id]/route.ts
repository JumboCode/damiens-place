/**
 * route.ts
 *
 * Admin endpoints for retrieving and updating a volunteer's
 * profile and hour history.
 *
 * Authors: Luisa Garciarramos and Elijah Chandler
 * Date Created: 12/1/2026
 */

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { VOLUNTEER_PROFILE_SELECT } from "@/lib/volunteer-profile";
import { getHourHistory } from "@/lib/hour-log";
import { NextResponse } from "next/server";
import { validateVolunteerFields } from "@/lib/applicant-validation";

type RouteContext = { params: Promise<{ id: string }> };

/**
 * GET
 *
 * Gets a volunteer's profile and hour history for an admin.
 *
 * @param request - The incoming request, including an optional month query.
 * @param params - The volunteer ID from the URL.
 * @returns The volunteer profile, hour logs, and totals, or an error response.
 */
export async function GET(request: Request, { params }: RouteContext) {
  const authError = await requireAdmin();

  if (authError) {
    return authError;
  }

  // Get the volunteer ID from the URL.
  const { id } = await params;

  const volunteer = await prisma.volunteer.findUnique({
    where: { id },
    select: VOLUNTEER_PROFILE_SELECT,
  });

  if (!volunteer) {
    return Response.json({ error: "Volunteer not found" }, { status: 404 });
  }

  const month = new URL(request.url).searchParams.get("month");

  const history = await getHourHistory(id, month);

  if ("error" in history) {
    return Response.json({ error: history.error }, { status: 400 });
  }

  return Response.json(
    {
      volunteer,
      hourLogs: history.hourLogs,
      totalMinutes: history.totalMinutes,
      monthMinutes: history.monthMinutes,
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    },
  );
}

/**
 * PATCH
 *
 * Allows an admin to update a volunteer's editable profile fields,
 * including their ACTIVE or INACTIVE status.
 *
 * @param request - The incoming request containing the proposed changes.
 * @param params - The volunteer ID from the URL.
 * @returns The updated volunteer profile or an error response.
 */
export async function PATCH(request: Request, { params }: RouteContext) {
  // Only authenticated admins can update volunteers.
  const authError = await requireAdmin();

  if (authError) {
    return authError;
  }

  const { id } = await params;

  // Read the JSON request body.
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON" },
      { status: 400 },
    );
  }

  // Admins may also change the volunteer's status.
  const volunteerData = validateVolunteerFields(body, true);

  if ("error" in volunteerData) {
    return NextResponse.json(
      { error: String(volunteerData.error) },
      { status: 400 },
    );
  }

  const { data } = volunteerData;

  try {
    const updated = await prisma.volunteer.update({
      where: { id },
      data: data as Parameters<typeof prisma.volunteer.update>[0]["data"],
      select: VOLUNTEER_PROFILE_SELECT,
    });

    return Response.json({ volunteer: updated }, { status: 200 });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2025") {
      return NextResponse.json(
        { error: "Volunteer does not exist" },
        { status: 404 },
      );
    }

    if (error instanceof Error && "code" in error && error.code === "P2002") {
      return NextResponse.json(
        { error: "Email + cell phone pair belongs to another volunteer" },
        { status: 409 },
      );
    }

    throw error;
  }
}
