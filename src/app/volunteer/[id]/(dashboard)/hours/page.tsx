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
import { getVolunteerSessionId } from "@/lib/volunteer-session";

export default async function VolunteerHoursPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const sessionId = await getVolunteerSessionId();
  // Only the volunteer who owns these hours can edit them
  const canEdit = sessionId === id;

  return (
    <>
      <HoursHistory volunteerId={id} canEdit={canEdit} />
      <div className="mt-10">
        <RecordHoursButton volunteerId={id} />
      </div>
    </>
  );
}
