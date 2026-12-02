/**
 * log-hours-validation.test.ts
 *
 * Tests for log-hours-validation
 *
 * By: Rim and Nirvaan
 */

import { describe, expect, it } from "@jest/globals";
import { validateLogHours } from "./log-hours-validation";

describe("requiredFieldsFilled", () => {
  it("reports an error for every missing field", () => {
    expect(
      validateLogHours({
        date: "",
        startTime: "",
        endTime: "",
        positionId: "",
        notes: "",
      }),
    ).toEqual({
      date: "This field is required.",
      startTime: "This field is required.",
      endTime: "This field is required.",
      positionId: "This field is required.",
    });
  });

  it("rejects an endTime earlier than startTime", () => {
    expect(
      validateLogHours({
        date: "2026-09-21",
        startTime: "09:00",
        endTime: "08:00",
        positionId: "p",
        notes: "",
      }),
    ).toEqual({
      endTime: "endTime must be after startTime.",
    });
  });
});
