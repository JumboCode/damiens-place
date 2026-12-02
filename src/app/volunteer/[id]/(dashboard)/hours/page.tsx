/**
 * page.tsx
 *
 * Displays the volunteer hours section of the dashboard.
 *
 * Author: Elijah
 * Date Created: 11/17/2026
 */

import Link from "next/link";

export default async function VolunteerHoursPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      {/* TODO(natalie): plug in the hours history (FE-volunteer-dashboard) */}
      <div id="volunteer-hours-history-slot" />

      <Link
        href={`/volunteer/${encodeURIComponent(id)}/log-hours`}
        className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90"
      >
        Log Hours
      </Link>
    </>
  );
}
