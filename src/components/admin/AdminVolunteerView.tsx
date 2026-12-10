/**
 * AdminVolunteerView.tsx
 *
 * Displays a volunteer's profile and monthly hour history for admins.
 *
 * Author: Elijah
 * Date Created: 12/08/2026
 */

"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { fetchAdminVolunteer } from "@/lib/admin-api";
import type { Volunteer, HourHistoryResult } from "@/lib/volunteer-api";
import VolunteerProfileCard from "@/components/profile/VolunteerProfileCard";
import CommonTabs from "@/components/common/CommonTabs";
import HoursHistory from "@/components/volunteer/HoursHistory";

/**
 * AdminVolunteerView
 *
 * Displays the volunteer's profile and monthly hour history for admins.
 *
 * @param volunteerId - The volunteer's ID from the URL
 * @returns admin volunteer detail view
 */
export default function AdminVolunteerView({
  volunteerId,
}: {
  volunteerId: string;
}) {
  const [volunteer, setVolunteer] = useState<Volunteer | null>(null);
  const [error, setError] = useState<{
    message: string;
    notFound: boolean;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadVolunteer() {
      setVolunteer(null);
      setError(null);

      const result = await fetchAdminVolunteer(volunteerId);

      if (cancelled) return;

      if (result.ok) {
        setVolunteer({
          ...result.volunteer,
          totalMinutes: result.totalMinutes,
        });
      } else {
        setError({
          message: result.message,
          notFound: result.notFound,
        });
      }
    }

    void loadVolunteer();

    return () => {
      cancelled = true;
    };
  }, [volunteerId]);

  /**
   * Fetches the volunteer's hour history for the selected month
   * using the admin endpoint.
   *
   * @param month - The selected month in YYYY-MM format
   * @returns hour history or an error message
   */
  const fetchHistory = useCallback(
    async (month: string): Promise<HourHistoryResult> => {
      const result = await fetchAdminVolunteer(volunteerId, month);

      if (result.ok) {
        return {
          ok: true,
          hourLogs: result.hourLogs,
          totalMinutes: result.totalMinutes,
          monthMinutes: result.monthMinutes ?? 0,
        };
      }

      return { ok: false, message: result.message };
    },
    [volunteerId],
  );

  if (!volunteer && !error) {
    return (
      <section className="py-10 text-center text-gray-500">Loading...</section>
    );
  }

  if (error?.notFound) {
    return (
      <section className="py-10 text-center text-gray-500">
        Volunteer not found
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-10 text-center text-red-500">
        {error.message}
      </section>
    );
  }

  if (!volunteer) {
    return null;
  }

  return (
    <>
      <Link
        href="/admin/volunteers"
        className="group flex items-center gap-3 px-4 py-4 sm:px-8 text-black transition-colors duration-200 hover:text-gray-600"
      >
        <ArrowLeft size={24} />
        <h3>Current Volunteers</h3>
      </Link>

      <div className="mx-auto w-full max-w-8xl px-4 pt-6 mb-10 sm:px-8">
        <VolunteerProfileCard volunteer={volunteer} showRoles />

        <section className="mt-10">
          <CommonTabs
            tabs={[
              {
                label: "Volunteer Hours",
                href: `/admin/volunteers/${encodeURIComponent(volunteerId)}`,
              },
            ]}
            ariaLabel="Volunteer sections"
          />

          <div className="pt-6 sm:px-6">
            <HoursHistory
              volunteerId={volunteerId}
              fetchHistory={fetchHistory}
            />
          </div>
        </section>
      </div>
    </>
  );
}
