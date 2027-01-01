"use client";

import React from "react";
import { useBooking } from "./BookingContext";
import { CalendarIcon } from "./Icons";

/**
 * Sticky bottom booking bar shown only on small mobile viewports (< 768px)
 * so the primary CTA is always one thumb-tap away without blocking content.
 */
export function MobileBookBar() {
  const { openBooking } = useBooking();

  return (
    <div className="mobile-book-bar" role="region" aria-label="Quick booking bar">
      <div className="mobile-book-bar-text">
        <strong>Condell Park · Men Only</strong>
        <span>From $135/session · By appointment</span>
      </div>
      <button
        type="button"
        className="btn btn-primary btn-sm"
        onClick={() => openBooking("single")}
      >
        <CalendarIcon size={15} />
        <span>Book Now</span>
      </button>
    </div>
  );
}
