/*
 * EditHourLog.tsx
 * 
 * opens a volunteer's existing hour log for editing 
 * 
 * Authors: Rim & Nirvaan
 * Date Created: 12/9/2026
 */
"use client";

import { useEffect, useState } from "react";
import { fetchHourHistory, type HourLog } from "@/lib/volunteer-api";
import LogHoursForm from "./LogHoursForm";

/**
 * Loads a volunteer's hour history and finds the entry matching the log ID
 * 
 * @params the volunteer id and the id of the hour log to edit
 * @returns the prefilled edit form or a loading/error/not-found message
 */
export default function EditHourLog({
  volunteerId,
  logId,
}: {
  volunteerId: string;
  logId: string;
}) {

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [found, setFound] = useState<HourLog | null>(null);

  useEffect(() => {
    async function loadHourLog() {
      setLoading(true);
      setError(null);

      // load every entry and find the one with this logId
      const result = await fetchHourHistory(volunteerId);

      if (result.ok) {
        const match = result.hourLogs.find((log) => log.id === logId);
        setFound(match ?? null);
      } else {
        setError(result.message);
      }
      setLoading(false);
    }
    loadHourLog();
  }, [volunteerId, logId]);

  if (loading) {
    return <p className="py-8 text-center text-gray-500">Loading...</p>;
  }

  if (error) {
    return (
      <p className="py-8 text-center text-gray-500">
        {error}
        {error}
      </p>
    );
  }

  if (!found) {
    return <p className="">Hour log not found</p>;
  }

  return <LogHoursForm volunteerId={volunteerId} hourLog={found} />;
}
