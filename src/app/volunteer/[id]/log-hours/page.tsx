/** Displays the log hours form for a signed-in volunteer. */
import { redirect } from "next/navigation";
import LogHoursForm from "@/components/volunteer/LogHoursForm";
import { getVolunteerSessionId } from "@/lib/volunteer-session";

/**
 * @param props - The route props containing the volunteer ID.
 * @returns The volunteer's log hours form.
 */
export default async function VolunteerHourLog({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const sessionId = await getVolunteerSessionId();

    if (sessionId === null) {
        redirect("/sign-in");
    }

    const { id } = await params;
    return <LogHoursForm volunteerId={id} />;
}