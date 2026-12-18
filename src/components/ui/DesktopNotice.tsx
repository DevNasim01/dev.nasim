"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Monitor, X } from "lucide-react";

const STORAGE_KEY = "devnasim_desktop_notice_dismissed";

export default function DesktopNotice() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const readyRef = useRef(false);
  const dismissedRef = useRef(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") {
        dismissedRef.current = true;
        return;
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }

    let showTimer: number | null = null;
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const syncVisibility = () => {
      setVisible(
        readyRef.current && !dismissedRef.current && !desktopQuery.matches
      );
    };
    const scheduleShow = (delayMs: number) => {
      if (showTimer !== null) window.clearTimeout(showTimer);
      showTimer = window.setTimeout(() => {
        readyRef.current = true;
        syncVisibility();
      }, delayMs);
    };

    const onReady = () => scheduleShow(450);
    window.addEventListener("portfolio:ready", onReady, { once: true });
    desktopQuery.addEventListener("change", syncVisibility);

    // Safe fallback if preloader already completed or was skipped
    scheduleShow(2400);

    return () => {
      window.removeEventListener("portfolio:ready", onReady);
      desktopQuery.removeEventListener("change", syncVisibility);
      if (showTimer !== null) window.clearTimeout(showTimer);
    };
  }, []);

  const handleDismiss = () => {
    dismissedRef.current = true;
    setVisible(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="status"
          aria-live="polite"
          data-testid="desktop-experience-notice"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-sm lg:hidden"
        >
          <div className="flex items-start gap-3 rounded-2xl border border-[#D5502D]/45 bg-[#212321]/95 p-3.5 text-[#F7FCFE] shadow-[0_18px_40px_-14px_rgba(33,35,33,0.7)] backdrop-blur-md">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#D5502D]/35 bg-[#273B52]">
              <Monitor className="h-4 w-4 text-[#D5502D]" aria-hidden="true" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-sans text-xs font-semibold text-[#F7FCFE]">
                Best viewed on Desktop or PC
              </p>
              <p className="mt-0.5 font-sans text-[11px] leading-relaxed text-[#D8D8D8]/80">
                Open on a PC or desktop browser for full interactive motion and hover previews.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss desktop notice"
              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#D8D8D8]/70 transition-colors hover:bg-[#F7FCFE]/10 hover:text-[#F7FCFE]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
