/**
 * volunteers-table.ts
 *
 * contains helpers for searching the admin volunteers table
 *
 * Created by William and Alex on 6 December 2026
 */

import type { VolunteerSummary } from "@/lib/admin-api";

/**
 * Finds volunteers whose name, email, or phone contains the query,
 * ignoring case and surrounding query whitespace. blank query keeps everyone.
 *
 * @param volunteers - the volunteers to search
 * @param query - the search text
 * @returns matching volunteers in their original order
 */
export function filterVolunteers(
  volunteers: VolunteerSummary[],
  query: string,
): VolunteerSummary[] {
  const search = query.trim().toLowerCase();

  if (!search) return volunteers;

  return volunteers.filter((volunteer) =>
    [
      `${volunteer.firstName} ${volunteer.lastName}`,
      volunteer.email,
      volunteer.cellPhone,
    ].some((value) => value.toLowerCase().includes(search)),
  );
}
