/**
 * VolunteersTable.tsx
 *
 * renders volunteers table for admin view
 */
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CircleCheck, CircleMinus, Search } from "lucide-react";

import { fetchVolunteers, type VolunteerSummary } from "@/lib/admin-api";
import { filterVolunteers } from "@/components/admin/volunteers-table";
import CommonChip from "@/components/common/CommonChip";
import Vector from "@/assets/icons/Vector.svg";

/**
 * Loads volunteers and displays a searchable admin table.
 */
export default function VolunteersTable() {
  const [volunteers, setVolunteers] = useState<VolunteerSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadVolunteers() {
      try {
        const result = await fetchVolunteers();

        if (cancelled) return;

        if (result.ok) {
          setVolunteers(result.volunteers);
        } else {
          setError(result.message);
        }
      } catch {
        if (!cancelled) {
          setError("Could not load volunteers.");
        }
      }
    }

    void loadVolunteers();

    return () => {
      cancelled = true;
    };
  }, []);

  const visible = filterVolunteers(volunteers ?? [], query);

  return (
    <section className="mb-4 py-6 sm:px-6">
      <h1 className="mb-6">Current Volunteers</h1>

      <div
        className="mb-6 flex items-center gap-3 rounded-lg border
          border-input-regular-frame bg-input-box px-4 py-3
          hover:border-input-hover-frame
          focus-within:border-input-focus-frame
          focus-within:ring-1 focus-within:ring-input-focus-frame"
      >
        <Search
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-muted-foreground"
        />

        <input
          type="search"
          aria-label="Search volunteers by name, email, or phone"
          placeholder="Search by name, email, or phone"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-w-0 flex-1 bg-transparent text-md
            text-text-primary outline-none
            placeholder:text-muted-foreground"
        />
      </div>

      {error !== null ? (
        <p role="alert" className="py-10 text-center text-error-msg">
          {error}
        </p>
      ) : volunteers === null ? (
        <p role="status" className="py-10 text-center text-muted-foreground">
          Loading volunteers...
        </p>
      ) : visible.length === 0 ? (
        <p role="status" className="py-10 text-center text-muted-foreground">
          No volunteers found
        </p>
      ) : (
        <div className="max-h-[650px] overflow-auto rounded-xl border border-dashboard-frame">
          <table className="w-full min-w-[900px] text-left text-md">
            <caption className="sr-only">
              Volunteers with email, total hours, roles, and status
            </caption>

            <thead className="sticky top-0 z-10 bg-gray-100 text-muted-foreground">
              <tr>
                {["Name", "Email", "Hours", "Role", "Status"].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-4 py-3 text-lg font-medium"
                  >
                    {heading}
                  </th>
                ))}
                <th scope="col" className="w-12 px-2 py-3">
                  <span className="sr-only">View volunteer</span>
                </th>
              </tr>
            </thead>

            <tbody>
              {visible.map((volunteer) => {
                const name =
                  `${volunteer.firstName} ${volunteer.lastName}`.trim();

                const initials = (
                  volunteer.firstName.trim().charAt(0) +
                  volunteer.lastName.trim().charAt(0)
                ).toUpperCase();

                const hours = Number((volunteer.totalMinutes / 60).toFixed(2));

                const active = volunteer.status === "ACTIVE";

                return (
                  <tr
                    key={volunteer.id}
                    className="group relative border-t border-dashboard-frame hover:bg-gray-100"
                  >
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/volunteers/${encodeURIComponent(volunteer.id)}`}
                        className="flex items-center gap-3
                          after:absolute after:inset-0
                          focus-visible:outline-none
                          focus-visible:after:ring-2
                          focus-visible:after:ring-inset
                          focus-visible:after:ring-primary"
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 items-center
                            justify-center rounded-full bg-muted-primary
                            text-xs font-medium text-primary"
                        >
                          {initials}
                        </span>
                        <span className="font-medium">{name}</span>
                      </Link>
                    </td>

                    <td className="break-all px-4 py-3">{volunteer.email}</td>

                    <td className="px-4 py-3 tabular-nums">{hours}</td>

                    <td className="px-4 py-3">
                      {volunteer.positions.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {volunteer.positions.map((position) => (
                            <CommonChip
                              key={position.id}
                              label={position.name}
                            />
                          ))}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">
                          No roles assigned
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        {active ? (
                          <CircleCheck
                            aria-hidden="true"
                            className="h-5 w-5 text-green-700"
                          />
                        ) : (
                          <CircleMinus
                            aria-hidden="true"
                            className="h-5 w-5 text-amber-700"
                          />
                        )}
                        {active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="pointer-events-none w-12 px-2 py-3">
                      <Image
                        src={Vector}
                        alt=""
                        className="h-4 w-4 opacity-0
                          transition-opacity group-hover:opacity-100
                          group-focus-within:opacity-100"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
