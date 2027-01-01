"use client";

import React from "react";
import { useBooking, type BookingPlanId } from "./BookingContext";

interface BookButtonProps {
  plan?: BookingPlanId;
  className?: string;
  children: React.ReactNode;
}

/**
 * Tiny client island button that opens the BookingDrawer to a chosen plan.
 * Keeps `src/app/page.tsx` a pure Server Component for fast static HTML & Lighthouse 100.
 */
export function BookButton({
  plan = "single",
  className = "btn btn-primary",
  children,
}: BookButtonProps) {
  const { openBooking } = useBooking();
  return (
    <button
      type="button"
      className={className}
      onClick={() => openBooking(plan)}
    >
      {children}
    </button>
  );
}
