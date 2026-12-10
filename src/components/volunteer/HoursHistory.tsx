/**
 * HoursHistory.tsx
 *
 * Displays volunteers monthly hour history, total time, and individual entries, select months
 *
 * Author: Abby, Jeremiah, Rim, Nirvaan
 * Date Created: 12/1/26
 */
"use client";

import { useState, useEffect } from "react";
import { pantryMonthKey, formatDuration } from "@/lib/time-conversion";
import {
  fetchHourHistory,
  type HourLog,
  type HourHistoryResult,
} from "@/lib/volunteer-api";
import MonthSelector from "@/components/MonthSelector";
import { SquarePen } from "lucide-react";
import Link from "next/link";

/**
 * HoursHistory src/components/volunteer/
 *
 * Displays volunteer monthly hours and volunteer time
 * Fetches updated history when selected month changes
 *
 * Auth: volunteer or admin
 * Params:
 *   volunteerId - ID of the volunteer whose hours are displayed
 *   fetchHistory - optional function for fetching hour history
 *   showEdit - whether to display the edit icon, defaults to true
 *
 * Returns: JSX component displaying monthly hour history
 * Errors:
 *   Display message if fetch fails
 */

export default function HoursHistory({
  volunteerId,
  fetchHistory,
  canEdit = false,
}: {
  volunteerId: string;
  fetchHistory?: (month: string) => Promise<HourHistoryResult>;
  canEdit?: boolean;
}) {
  // "YYYY-MM", starting on the current month
  const [month, setMonth] = useState(() => pantryMonthKey(new Date()));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hourLogs, setHourLogs] = useState<HourLog[]>([]);
  const [, setTotalMinutes] = useState(0);
  const [monthMinutes, setMonthMinutes] = useState(0);

  useEffect(() => {
    async function loadHistory() {
      setLoading(true);
      setError(null);

      const result = fetchHistory
        ? await fetchHistory(month)
        : await fetchHourHistory(volunteerId, month);

      if (result.ok) {
        setHourLogs(result.hourLogs);
        setTotalMinutes(result.totalMinutes);
        setMonthMinutes(result.monthMinutes);
      } else {
        setError(result.message);
      }
      setLoading(false);
    }
    loadHistory();
  }, [volunteerId, month, fetchHistory]);
  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[24px] font-bold text-black">
          Monthly Volunteer Hours
        </h1>

        <MonthSelector month={month} onMonthChange={setMonth} />
      </div>

      <div className="mt-8 flex h-[170px] w-full items-center justify-center rounded-xl bg-[#FCF8FA]">
        <p className="text-[36px] font-bold text-black">
          {!loading && !error ? formatDuration(monthMinutes) : "-"}
        </p>
      </div>

      {loading && <p className="py-8 text-center text-gray-500">Loading...</p>}
      {!loading && error && (
        <p className="py-8 text-center text-red-500">{error}</p>
      )}
      {!loading && !error && hourLogs.length === 0 && (
        <p className="py-8 text-center text-gray-500">No hours found</p>
      )}

      {!loading && !error && hourLogs.length > 0 && (
        <div className="mt-6 overflow-x-auto rounded-lg border border-dashboard-frame">
          <table className="w-full text-left">
            <thead className="bg-[#F3F1F2]">
              <tr className="border-b border-dashboard-frame">
                <th className="w-[20%] px-3 py-2 text-lg font-medium text-[#666666]">
                  Date
                </th>
                <th className="w-[20%] px-3 py-2 text-lg font-medium text-[#666666]">
                  Total Volunteer Time
                </th>
                <th className="w-[20%] px-3 py-2 text-lg font-medium text-[#666666]">
                  Start Time
                </th>
                <th className="w-[20%] px-3 py-2 text-lg font-medium text-[#666666]">
                  End Time
                </th>
                {canEdit && <th className="w-[20%]" />}
              </tr>
            </thead>

            <tbody>
              {hourLogs.map((log) => (
                <tr
                  key={log.id}
                  className="border-b border-dashboard-frame last:border-b-0"
                >
                  <td className="px-3 py-2 text-sm">
                    {new Date(log.startsAt).toLocaleDateString("en-US", {
                      timeZone: "America/New_York",
                      month: "2-digit",
                      day: "2-digit",
                      year: "numeric",
                    })}
                  </td>

                  <td className="px-3 py-2 text-sm">
                    {formatDuration(log.minutes)}
                  </td>

                  <td className="px-3 py-2 text-sm">
                    {new Date(log.startsAt).toLocaleTimeString("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                      timeZone: "America/New_York",
                    })}
                  </td>

                  <td className="px-3 py-2 text-sm">
                    {new Date(log.endsAt).toLocaleTimeString("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                      timeZone: "America/New_York",
                    })}
                  </td>

                  {canEdit && (
                    <td className="bg-[#F3F1F2] px-3 py-2">
                      <Link
                        href={`/volunteer/${encodeURIComponent(volunteerId)}/log-hours/${encodeURIComponent(log.id)}`}
                        aria-label="Edit hour log"
                        className="ml-auto block w-fit text-gray-400 hover:text-gray-700"
                      >
                        <SquarePen size={18} aria-hidden="true" />
                      </Link>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
