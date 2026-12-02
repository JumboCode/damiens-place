/**
 * volunteer-profile.ts
 *
 * Shared selection of volunteer profile fields for volunteer
 * and admin endpoints.
 */

import { Prisma } from "@/generated/prisma/client";

// The profile fields shared by GET and PATCH.
export const VOLUNTEER_PROFILE_SELECT = {
  id: true,
  status: true,
  firstName: true,
  lastName: true,
  email: true,
  cellPhone: true,
  homePhone: true,
  photoUrl: true,
  photoConsent: true,
  emergencyContactName: true,
  emergencyContactPhone: true,
  emergencyContactRelationship: true,
  positions: { select: { id: true, name: true } },
} satisfies Prisma.VolunteerSelect;
