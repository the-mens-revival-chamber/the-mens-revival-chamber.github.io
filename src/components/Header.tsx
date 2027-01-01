"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { useBooking } from "./BookingContext";
import { CalendarIcon, CloseIcon, MenuIcon, UserIcon } from "./Icons";

/**
 * Sticky sanctuary navigation bar mirroring the client mockup.
 * Collapses cleanly into an accessible mobile drawer below 1024px.
 */
export function Header() {
  const { openBooking } = useBooking();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu on Escape key or desktop resize.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const portalUrl = SITE_CONFIG.booking.memberPortalUrl.trim();

  return (
    <header className="site-header">
      <div className="container header-inner">
        {/* Brand Logo Lockup */}
        <Link href="/" className="brand-lockup">
          <img
            src="/images/taj-logo-sm.webp"
            alt=""
            width={44}
            height={44}
            className="brand-logo-img"
            decoding="async"
          />
          <span className="brand-wordmark">
            <span className="brand-wordmark-top">The</span>
            <span className="brand-wordmark-main">Men&rsquo;s Revival</span>
            <span className="brand-wordmark-sub">Chamber</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="nav-desktop" aria-label="Primary navigation">
          {SITE_CONFIG.navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="header-actions">
          {portalUrl ? (
            <a
              href={portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="header-login"
            >
              <UserIcon size={16} />
              <span>Log In</span>
            </a>
          ) : (
            <button
              type="button"
              className="header-login"
              onClick={() => openBooking("intensive")}
              title="Member portal & subscription access"
            >
              <UserIcon size={16} />
              <span>Members</span>
            </button>
          )}
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => openBooking("single")}
          >
            <CalendarIcon size={16} />
            <span>Book a Session</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-panel"
          className="mobile-nav-panel"
          aria-label="Mobile navigation"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              <span>{link.label}</span>
              <span aria-hidden="true" style={{ color: "var(--gold-mid)" }}>
                →
              </span>
            </Link>
          ))}
          <div className="mobile-nav-actions">
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={() => {
                setMenuOpen(false);
                openBooking("single");
              }}
            >
              <CalendarIcon size={16} />
              <span>Book a Session</span>
            </button>
            <button
              type="button"
              className="btn btn-outline btn-full"
              onClick={() => {
                setMenuOpen(false);
                openBooking("intensive");
              }}
            >
              <span>Explore Memberships</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
