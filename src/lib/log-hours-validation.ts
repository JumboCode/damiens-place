/*
 * log-hours-validation.ts
 *
 * Validates hour logging form inputs
 *
 * Author: Rim and Nirvaan
 * Date Created: 12/1/26
 *
 */

import type { LogHoursInput } from "./volunteer-api";

/*
 * validateLogHours
 *
 * Checks that all required inputs are populated and endTime is after startTime
 * and returs errors if not
 *
 * @params LogHoursInput - the input values to the form
 * @returns errors - array with various error messages depending on the the field that's 'bad'
 */
export function validateLogHours(input: LogHoursInput): Record<string, string> {
  // DONE: date, startTime, endTime, and positionId are required. endTime must be after startTime.
  const HOURS_REQUIRED_FIELDS = [
    "date",
    "startTime",
    "endTime",
    "positionId",
  ] as const;

  const errors: Record<string, string> = {};

  for (const field of HOURS_REQUIRED_FIELDS) {
    if (!input[field].trim()) {
      // DONE: return an error message per bad field ({} when everything is fine)
      errors[field] = "This field is required.";
    }

    if (input.startTime && input.endTime && input.endTime <= input.startTime) {
      errors.endTime = "endTime must be after startTime.";
    }
  }
  return errors;
}
