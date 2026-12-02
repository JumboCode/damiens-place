/**
 * LogHoursForm.tsx
 *
 * the form for volunteers to log new hours
 *
 * Authors: Rim and Nirvaan
 */
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FormField from "@/components/application/FormField";
import FormTextArea from "@/components/application/FormTextArea";
import CommonDropdown from "@/components/common/CommonDropdown";
import CommonButton from "@/components/common/CommonButton";
import { validateLogHours } from "@/lib/log-hours-validation";
import {
  logHours,
  type LogHoursInput,
  type Volunteer,
} from "@/lib/volunteer-api";
import ConfirmModal from "@/components/common/ConfirmModal";

/**
 * LogHoursForm
 *
 * @params - volunteerId
 * @returns the log hours form and a popup after a successful submission.
 */
export default function LogHoursForm({ volunteerId }: { volunteerId: string }) {
  // DONE: state for the fields, the field errors, the positions, the server error, and submitting

  const EMPTY_FIELDS: LogHoursInput = {
    date: "",
    startTime: "",
    endTime: "",
    positionId: "",
    notes: "",
  };

  const [fields, setFields] = useState<LogHoursInput>(EMPTY_FIELDS);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [positions, setPositions] = useState<Volunteer["positions"]>([]);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    async function loadPositions() {
      try {
        const response = await fetch("/api/positions");
        if (!response.ok) {
          setServerError("Could not load positions.");
          return;
        } else {
          const data = await response.json();
          setPositions(data.positions);
        }
      } catch {
        setServerError("Could not load positions.");
      }
    }

    loadPositions();
  }, []);

  // on submit: validate, then logHours. Show field errors under their fields and a server error in red.
  async function handleSubmit(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    if (submitting || submitted) {
      return;
    }

    setServerError(null);
    const errors = validateLogHours(fields);
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitting(true);
    const result = await logHours(volunteerId, fields);
    setSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
    } else {
      setServerError(result.message);
    }
  }

  const router = useRouter();
  const profilePath = `/volunteer/${encodeURIComponent(volunteerId)}`;
  const hoursPath = `${profilePath}/hours`;

  return (
    <div className="flex flex-col gap-6 px-12 py-4">
      <Link
        href={profilePath}
        className="flex w-fit items-center gap-3 transition-colors duration-200 hover:text-muted-foreground"
      >
        <ArrowLeft size={24} />
        <h3>Volunteer Profile</h3>
      </Link>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
        <h1 className="text-center text-3xl">Record Volunteer Hours Form</h1>

        <div className="grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-3">
          <FormField
            label="Date of Volunteering"
            name="date"
            type="date"
            value={fields.date}
            onChange={(date) => setFields((prev) => ({ ...prev, date }))}
            error={fieldErrors.date}
            required
          />
          <FormField
            label="Start Time"
            name="startTime"
            type="time"
            value={fields.startTime}
            onChange={(startTime) =>
              setFields((prev) => ({ ...prev, startTime }))
            }
            error={fieldErrors.startTime}
            required
          />
          <FormField
            label="End Time"
            name="endTime"
            type="time"
            value={fields.endTime}
            onChange={(endTime) => setFields((prev) => ({ ...prev, endTime }))}
            error={fieldErrors.endTime}
            required
          />

          <div className="flex flex-col gap-1">
            <p>
              Role <span className="text-error-msg">*</span>
            </p>
            <CommonDropdown
              options={positions.map((position) => ({
                value: position.id,
                label: position.name,
              }))}
              selectedValues={fields.positionId ? [fields.positionId] : []}
              onChange={(newIds) =>
                setFields((prev) => ({
                  ...prev,
                  positionId: newIds[newIds.length - 1] ?? "",
                }))
              }
              error={fieldErrors.positionId}
            />
          </div>
        </div>

        <FormTextArea
          label="Anything You Want Us to Know"
          name="notes"
          rows={8}
          value={fields.notes}
          onChange={(notes) => setFields((prev) => ({ ...prev, notes }))}
        />

        {serverError && (
          <p role="alert" className="text-error-msg">
            {serverError}
          </p>
        )}

        <CommonButton
          type="submit"
          title="Submit"
          disabled={submitting}
          size="md"
          fullWidth
        />
      </form>

      {submitted && (
        <ConfirmModal
          title="Response submitted"
          content="Your Volunteer Time has been recorded. Go to your profile to check the updates."
          icon={
            <span className="grid size-24 place-items-center rounded-full bg-primary text-primary-foreground">
              <Check size={40} aria-hidden="true" />
            </span>
          }
          confirmTitle="Close"
          fullWidthButtons
          onConfirm={() => router.push(hoursPath)}
        />
      )}
    </div>
  );
}
