/**
 * page.tsx
 *
 * Displays the volunteer hours section of the dashboard.
 *
 * Author: Elijah, Abby, Jeremiah
 * Date Created: 11/17/2026
 */
import RecordHoursButton from "@/components/volunteer/RecordHoursButton";
import HoursHistory from "@/components/volunteer/HoursHistory";

export default async function VolunteerHoursPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <>
      <HoursHistory volunteerId={id} />
      <div className="mt-10">
        <RecordHoursButton volunteerId={id} />
      </div>
    </>
  );
}
