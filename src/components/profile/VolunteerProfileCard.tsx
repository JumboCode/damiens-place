/**
 * VolunteerProfileCard.tsx
 *
 * Shared volunteer profile card for the volunteer and admin dashboards.
 *
 * Author: Elijah
 * Date Created: 12/08/2026
 */

"use client";

import ProfileCard from "@/components/profile/ProfileCard";
import ProfileInfoCard from "@/components/profile/ProfileInfo";
import CommonChip from "@/components/common/CommonChip";
import type { Volunteer } from "@/lib/volunteer-api";
import { Mail, Phone, UserRound, UsersRound, Clock3 } from "lucide-react";

const ICON_CLASS = "size-5 shrink-0 text-gray-400";

/**
 * VolunteerProfileCard
 *
 * Displays the volunteer's profile information and optionally their roles.
 *
 * @param volunteer - The volunteer whose profile is displayed
 * @param showRoles - Whether to display role chips, defaults to false
 */
export default function VolunteerProfileCard({
  volunteer,
  showRoles = false,
}: {
  volunteer: Volunteer;
  showRoles?: boolean;
}) {
  const name =
    [volunteer.firstName, volunteer.lastName].filter(Boolean).join(" ") ||
    "Volunteer";

  const displayValue = (value: string | null | undefined) =>
    value?.trim() || "—";

  return (
    <ProfileCard name={name} photoUrl={volunteer.photoUrl}>
      {showRoles && volunteer.positions.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {volunteer.positions.map((position) => (
            <CommonChip key={position.id} label={position.name} />
          ))}
        </div>
      )}

      <ProfileInfoCard
        items={[
          {
            label: "Email",
            icon: <Mail aria-hidden="true" className={ICON_CLASS} />,
            value: displayValue(volunteer.email),
          },
          {
            label: "Cell Phone",
            icon: <Phone aria-hidden="true" className={ICON_CLASS} />,
            value: displayValue(volunteer.cellPhone),
          },
          {
            label: "Photo Consent",
            icon: <UserRound aria-hidden="true" className={ICON_CLASS} />,
            value: volunteer.photoConsent ? "Yes" : "No",
          },
          {
            label: "Emergency Contact",
            icon: <UserRound aria-hidden="true" className={ICON_CLASS} />,
            value: displayValue(volunteer.emergencyContactName),
          },
          {
            label: "Emergency Contact Number",
            icon: <Phone aria-hidden="true" className={ICON_CLASS} />,
            value: displayValue(volunteer.emergencyContactPhone),
          },
          {
            label: "Relationship to Volunteer",
            icon: <UsersRound aria-hidden="true" className={ICON_CLASS} />,
            value: displayValue(volunteer.emergencyContactRelationship),
          },
          {
            label: "Total Volunteer Hours",
            icon: <Clock3 aria-hidden="true" className={ICON_CLASS} />,
            value: `${(volunteer.totalMinutes / 60).toLocaleString(undefined, {
              maximumFractionDigits: 2,
            })}`,
          },
        ]}
      />
    </ProfileCard>
  );
}
