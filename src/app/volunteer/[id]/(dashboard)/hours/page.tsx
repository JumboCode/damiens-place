/**
 * page.tsx
 *
 * Displays the volunteer hours section of the dashboard.
 *
 * Author: Elijah, Abby, Jeremiah
 * Date Created: 11/17/2026
 */
import HoursHistory from "@/components/volunteer/HoursHistory";

export default async function VolunteerHoursPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

<<<<<<< HEAD
import Link from "next/link";

export default async function VolunteerHoursPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
=======
>>>>>>> 3d419d2433c2e00ded2b2b376d57e5d382492412
  return (
    <>
      <HoursHistory volunteerId={id} />

      <Link
        href={`/volunteer/${encodeURIComponent(id)}/log-hours`}
        className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90"
      >
        Log Hours
      </Link>
    </>
  );
}
