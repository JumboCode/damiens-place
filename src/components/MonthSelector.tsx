"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatMonth, pantryMonthKey, shiftMonth } from "@/lib/time-conversion";

type MonthSelectorProps = {
  month: string;
  onMonthChange: (month: string) => void;
};

export default function MonthSelector({
  month,
  onMonthChange,
}: MonthSelectorProps) {
  const atCurrentMonth = month >= pantryMonthKey(new Date());

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label="Previous month"
        className="rounded border border-dashboard-frame px-2 py-1 text-xs flex items-center 
        focus-visible:outline-none focus-visible:ring-2 
        focus-visible:ring-primary hover:enabled:bg-gray-50"
        onClick={() => onMonthChange(shiftMonth(month, -1))}
      >
        <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
      </button>
      <span className="mx-1 whitespace-nowrap text-lg font-medium">
        {formatMonth(month)}
      </span>
      <button
        type="button"
        aria-label="Next month"
        disabled={atCurrentMonth}
        className="rounded border border-dashboard-frame px-2 py-1 text-xs flex items-center 
        focus-visible:outline-none focus-visible:ring-2 
        focus-visible:ring-primary hover:enabled:bg-gray-100 disabled:cursor-not-allowed
        disabled:opacity-50"
        onClick={() => onMonthChange(shiftMonth(month, 1))}
      >
        <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  );
}
