/**
 * page.tsx
 * 
 * Opens the edit form for a signed-in volunteer’s own hour log.
 *
 * By Rim and Nirvaan
 */


/** Displays the log hours form for a signed-in volunteer. */
import { redirect } from "next/navigation";
import EditHourLog from "@/components/volunteer/EditHourLog";
import { getVolunteerSessionId } from "@/lib/volunteer-session";

/**
 * @param props - The route props containing the volunteer ID.
 * @returns The volunteer's edit log hours form.
 */
export default async function VolunteerEditHourLog({
  params,
}: {
  params: Promise<{ id: string; logId: string }>;
}) {
  const sessionId = await getVolunteerSessionId();

  if (sessionId === null) {
    redirect("/sign-in");
  }

  const { id, logId } = await params;

  // A volunteer can only edit their own hours
  if (sessionId !== id) {
    redirect(`/volunteer/${sessionId}/hours`);
  }

  return <EditHourLog volunteerId={id} logId={logId} />;
}
