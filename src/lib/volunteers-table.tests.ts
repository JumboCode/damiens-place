/**
 * volunteers-table.ts
 *
 * contains test for filterVolunteers helper
 *
 * Created by William and Alex on 7 Dec 2026
 */

import type { VolunteerSummary } from "@/lib/admin-api";
import { filterVolunteers } from "@/components/admin/volunteers-table";

describe("filterVolunteers", () => {
  const volunteers: VolunteerSummary[] = [
    {
      id: "v1",
      firstName: "Jane",
      lastName: "Doe",
      email: "jane@example.com",
      cellPhone: "555-123-4567",
      status: "ACTIVE",
      positions: [{ id: "p1", name: "Stocking" }],
      totalMinutes: 120,
    },
    {
      id: "v2",
      firstName: "Alex",
      lastName: "Smith",
      email: "alex@example.com",
      cellPhone: "555-987-6543",
      status: "INACTIVE",
      positions: [],
      totalMinutes: 0,
    },
  ];

  it.each(["", "   ", "\t\n"])(
    "returns everyone for a blank query: %j",
    (query) => {
      expect(filterVolunteers(volunteers, query)).toEqual(volunteers);
    },
  );

  it.each([
    ["first name", "jane"],
    ["last name", "doe"],
    ["full name", "Jane Doe"],
    ["partial name", "jan"],
    ["email", "jane@example.com"],
    ["partial phone number", "123-4567"],
    ["mixed case", "jAnE dOe"],
    ["surrounding whitespace", "  Jane  "],
  ])("matches by %s", (_description, query) => {
    expect(filterVolunteers(volunteers, query)).toEqual([volunteers[0]]);
  });

  it("includes inactive volunteers when they match", () => {
    expect(filterVolunteers(volunteers, "smith")).toEqual([volunteers[1]]);
  });

  it("preserves the original order of matching volunteers", () => {
    const reversed = [volunteers[1], volunteers[0]];

    expect(filterVolunteers(reversed, "example.com")).toEqual(reversed);
  });

  it("returns an empty array when nothing matches", () => {
    expect(filterVolunteers(volunteers, "nobody")).toEqual([]);
  });

  it("handles an empty volunteers array", () => {
    expect(filterVolunteers([], "Jane")).toEqual([]);
  });

  it("does not change the original volunteers", () => {
    const original = structuredClone(volunteers);

    filterVolunteers(volunteers, "Jane");

    expect(volunteers).toEqual(original);
  });
});
