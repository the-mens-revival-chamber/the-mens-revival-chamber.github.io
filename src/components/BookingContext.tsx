"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { BookingDrawer } from "./BookingDrawer";

export type BookingPlanId = "single" | "intensive" | "balance" | "maintenance";

interface BookingContextValue {
  openBooking: (plan?: BookingPlanId) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

/**
 * Provides a single shared BookingDrawer triggered from any CTA on the site
 * ("Book a Session", "Join Weekly", mobile sticky bar, etc.).
 */
export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activePlan, setActivePlan] = useState<BookingPlanId>("single");

  const openBooking = useCallback((plan: BookingPlanId = "single") => {
    setActivePlan(plan);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking }}>
      {children}
      <BookingDrawer
        isOpen={isOpen}
        activePlan={activePlan}
        onSelectPlan={setActivePlan}
        onClose={closeBooking}
      />
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
