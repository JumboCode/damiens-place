/**
 * RecordHoursButton.tsx
 *
 * Button that takes a volunteer to the log hours form.
 *
 * Author: Natalie
 * Date Created: 12/2/2026
 */
"use client";

import { useRouter } from "next/navigation";
import CommonButton from "@/components/common/CommonButton";

export default function RecordHoursButton({
  volunteerId,
}: {
  volunteerId: string;
}) {
  const router = useRouter();

  return (
    <CommonButton
      title="Record Volunteer Hours"
      onClick={() =>
        router.push(`/volunteer/${encodeURIComponent(volunteerId)}/log-hours`)
      }
      size="md"
      fullWidth
    />
  );
}
