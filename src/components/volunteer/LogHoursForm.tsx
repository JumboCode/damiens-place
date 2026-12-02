/**
 * LogHoursForm.tsx
 *
 * the form for volunteers to log new hours
 *
 * Authors: Rim and Nirvaan
 */
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { positions } from "@prisma/seed-data/positions";
import { LogHoursInput } from "@/lib/volunteer-api";
import { ArrowLeft, Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FormField from "@/components/application/FormField";
import FormTextArea from "@/components/application/FormTextArea";
import { type Volunteer } from "@/lib/volunteer-api";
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
  }, [positions]);

  // on submit: validate, then logHours. Show field errors under their fields and a server error in red.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
  const hoursPath = `/volunteer/${encodeURIComponent(volunteerId)}/hours`;

  return (
    <>
      <Link
        href="/volunteer/<id>/hours"
        className="group flex items-center gap-3 px-8 py-4 text-black transition-colors duration-200 hover:text-gray-600"
      >
        <ArrowLeft size={24} />
        <h3>Monthly Volunteer Hours</h3>
      </Link>

      <h1 className="self-stretch text-center font-['Inclusive_Sans'] text-[36px] font-bold leading-normal text-black">
        Record Volunteer Hours Form
      </h1>
      <div className="inline-grid grid-flow-row grid-cols-3 grid-rows-[repeat(2,fit-content(100%))] gap-y-6 gap-x-[88px] self-stretch">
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
          onChange={(startTime) => setFields({ ...fields, startTime })}
          error={fieldErrors.startTime}
          required
        />
        <FormField
          label="End Time"
          name="endTime"
          type="time"
          value={fields.endTime}
          onChange={(endTime) => setFields({ ...fields, endTime })}
          error={fieldErrors.endTime}
          required
        />

        <div id="roleDropdown">
          <p className="font-medium">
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

      <div id="notesSection">
        <FormTextArea
          label="Anything You Want Us to Know"
          name="notes"
          value={fields.notes}
          onChange={(notes) => setFields({ ...fields, notes })}
        />
      </div>
      <div className="flex items-center justify-center gap-[10px] self-stretch rounded-full bg-[#953756] px-[33px] py-[15px]">
        <CommonButton
          title="Submit"
          onClick={handleSubmit}
          disabled={submitting}
          size="lg"
        />
      </div>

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
    </>
  );
}
