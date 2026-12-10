/**
 * admin-api.ts
 *
 * calls POST and sends approval or rejection and returns if succeeded or not
 * calls GET and sends approval or rejects if succeeded or not
 *
 * Author: Abby, Alex, Carter, Jeremiah, Elijah
 * Date Created: 11/06/26
 */
import { ApplicantStatus, DayOfWeek } from "../generated/prisma/enums";
import type { Volunteer } from "../generated/prisma/client";
import type { Volunteer as VolunteerProfile, HourLog } from "./volunteer-api";

export type Decision = "approve" | "reject";

export type DecisionResult = { ok: true } | { ok: false; message: string };

/**
 * decideApplicant
 *
 * calls POST and sends approval or rejection and returns if succeeded or not
 *
 * @param applicantId - applicants id string
 * @param decision - approve/reject
 * @returns decisionResult - success or failure -> with error message
 *
 */
export async function decideApplicant(
  applicantId: string,
  decision: Decision,
): Promise<DecisionResult> {
  try {
    const response = await fetch(
      `/api/applicants/${encodeURIComponent(applicantId)}/${decision}`,
      {
        method: "POST",
      },
    );

    if (response.ok) {
      return { ok: true };
    } else {
      const data = await response.json();
      if (
        typeof data === "object" &&
        data !== null &&
        "error" in data &&
        typeof data.error === "string"
      ) {
        return { ok: false, message: data.error };
      } else {
        return { ok: false, message: "sometthing went wrong" };
      }
    }
  } catch {
    return { ok: false, message: "something went wrong" };
  }
}

export type ApplicantDetail = {
  id: string;
  status: ApplicantStatus;
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  cellPhone: string;
  homePhone: string | null;
  proofOfResidenceUrl: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelationship: string | null;
  positions: {
    id: string;
    name: string;
  }[];
  availableDays: DayOfWeek[];
  availableHours: string | null;
  hasDisability: boolean | null;
  disabilityDetails: string | null;
  materialsReviewedAt: string | null;
  wavierAccepted: boolean | null;
  waiverSignature: string | null;
  agreementAccpeted: boolean | null;
  agreementSignature: string | null;
  complianceAcceptedAt: string | null;
  minorReleaseAccepted: string | null;
  minorGuardianSignature: string | null;
  minorSignature: string | null;
  onboardingAvailability: string | null;
  submittedAt: string | null;
  reviewedAt: string | null;
  reviewedByClerkId: string | null;
  volunteerId: string | null;
  volunteer: Volunteer;
  createdAt: string;
  updatedAt: string;
};

export type ApplicantDetailResult =
  | { ok: true; applicant: ApplicantDetail }
  | { ok: false; message: string; notFound: boolean };

/**
 * <GET> /src/lib/admin-api.ts
 *
 * Retrieves a specific applicants submission for admin
 *
 * Auth: admin
 * Params:
 *   id - applicants id
 *
 * Returns: 200 - ok: true
 * Errors:
 *   404 - failed to fetch applicant
 *
 */

export async function fetchApplicantDetail(
  id: string,
): Promise<ApplicantDetailResult> {
  try {
    const response = await fetch(`/api/applicants/${encodeURIComponent(id)}`);
    let data: { error?: string; applicant?: ApplicantDetail };

    try {
      data = await response.json();
    } catch {
      return {
        ok: false,
        message: "Invalid response from server.",
        notFound: response.status === 404,
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        message: data?.error ?? "Failed to fetch applicant.",
        notFound: response.status === 404,
      };
    }

    return {
      ok: true,
      applicant: data.applicant as ApplicantDetail,
    };
  } catch {
    return {
      ok: false,
      message: "Network error / Bad API call",
      notFound: false,
    };
  }
}

export type ApplicantSummary = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  status: "SUBMITTED" | "APPROVED" | "REJECTED";
  submittedAt: string | null;
};

export type ApplicantsResult =
  { ok: true; applicants: ApplicantSummary[] } | { ok: false; message: string };

/**
 * fetchApplicants
 *
 * calls GET /api/applicants and returns every non-draft applicant,
 * newest first. does not throw, failure comes back as an error message
 *
 * @returns ApplicantsResult - applicant list or failure with an error message
 */
export async function fetchApplicants(): Promise<ApplicantsResult> {
  try {
    const response = await fetch("/api/applicants");
    const body = await response.json();

    if (response.ok) {
      if (
        typeof body !== "object" ||
        body === null ||
        !("applicants" in body) ||
        !Array.isArray(body.applicants)
      ) {
        return { ok: false, message: "Invalid applicants response." };
      }

      return { ok: true, applicants: body.applicants };
    }
    return { ok: false, message: body?.error ?? "Something went wrong" };
  } catch {
    return { ok: false, message: "Could not load applicants." };
  }
}

export type AdminVolunteerResult =
  | {
      ok: true;
      volunteer: VolunteerProfile;
      hourLogs: HourLog[];
      totalMinutes: number;
      monthMinutes: number | null;
    }
  | { ok: false; message: string; notFound: boolean };

/**
 * GET a volunteer's profile and hour history using their encoded id
 * with an optional month. returns the profile and hour history on success
 * or a message on failure, including fetch and json parsing failures.
 * notFound only triggered by 404
 */
export async function fetchAdminVolunteer(
  id: string,
  month?: string,
): Promise<AdminVolunteerResult> {
  let notFound = false;

  try {
    const url = `/api/admin/volunteers/${encodeURIComponent(id)}${
      month !== undefined ? `?month=${encodeURIComponent(month)}` : ""
    }`;

    const response = await fetch(url, {
      method: "GET",
    });
    notFound = response.status === 404;
    const data = await response.json();

    if (response.ok) {
      return {
        ok: true,
        volunteer: data.volunteer,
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
          : "Unable to load volunteer.",
      notFound,
    };
  } catch {
    return { ok: false, message: "Unable to load volunteer.", notFound };
  }
}

export type VolunteerSummary = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  cellPhone: string;
  status: "ACTIVE" | "INACTIVE";
  positions: { id: string; name: string }[];
  totalMinutes: number;
};

export type VolunteersResult =
  { ok: true; volunteers: VolunteerSummary[] } | { ok: false; message: string };

/**
 * fetchVolunteers
 *
 * calls GET /api/admin/volunteers and returns volunteers,
 * newest first. does not throw. failure comes back as an error message
 *
 * @returns VolunteersResult - volunteer list or failure with error message
 */ export async function fetchVolunteers(): Promise<VolunteersResult> {
  try {
    const response = await fetch("/api/admin/volunteers");
    const body = await response.json();

    if (response.ok) {
      if (
        typeof body !== "object" ||
        body === null ||
        !("volunteers" in body) ||
        !Array.isArray(body.volunteers)
      ) {
        return { ok: false, message: "Invalid volunteers response." };
      }

      return { ok: true, volunteers: body.volunteers };
    }
    return { ok: false, message: body?.error ?? "Something went wrong." };
  } catch {
    return { ok: false, message: "Could not load volunteers." };
  }
}
