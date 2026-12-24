"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { OPEN_CONSULTATION_POPUP_EVENT } from "@/lib/whatsappConsultation";

const AUTO_POPUP_DEADLINE_MS = 3000;
const PRELOAD_DELAY_MS = 800;

const ConsultationPopupModal = dynamic(
  () => import("@/components/shared/ConsultationPopupModal"),
  { ssr: false }
);

/**
 * Lightweight D02 loader for ConsultationPopupModal.
 * - Keeps the popup bundle (~17 KB) out of the initial critical hydration chunk.
 * - Tracks the original page-initialization timestamp and passes the remaining
 *   auto-open delay (`max(0, 3000 - elapsed)`) to ConsultationPopupModal so the
 *   automatic popup opens at the original ~3s deadline rather than restarting a
 *   fresh 3s timer after mounting.
 * - Replays any early manual `ryanclinic:open-consultation-popup` click with its
 *   exact consultation context once mounted.
 */
export default function DeferredConsultationPopup() {
  const [mountState, setMountState] = useState({
    mounted: false,
    remainingDelayMs: AUTO_POPUP_DEADLINE_MS,
  });
  const pageInitTimeRef = useRef(null);
  const pendingEventDetailRef = useRef(undefined);

  useEffect(() => {
    if (pageInitTimeRef.current === null) {
      pageInitTimeRef.current = Date.now();
    }

    if (mountState.mounted) {
      if (pendingEventDetailRef.current !== undefined) {
        const detail = pendingEventDetailRef.current;
        pendingEventDetailRef.current = undefined;
        const replayTimer = setTimeout(() => {
          window.dispatchEvent(
            new CustomEvent(OPEN_CONSULTATION_POPUP_EVENT, { detail })
          );
        }, 60);
        return () => clearTimeout(replayTimer);
      }
      return undefined;
    }

    const triggerMount = () => {
      const elapsed = Date.now() - (pageInitTimeRef.current || Date.now());
      const remaining = Math.max(0, AUTO_POPUP_DEADLINE_MS - elapsed);
      setMountState({ mounted: true, remainingDelayMs: remaining });
    };

    function handleEarlyOpen(event) {
      pendingEventDetailRef.current = event?.detail ?? null;
      triggerMount();
    }

    window.addEventListener(OPEN_CONSULTATION_POPUP_EVENT, handleEarlyOpen);
    const preloadTimer = setTimeout(triggerMount, PRELOAD_DELAY_MS);

    return () => {
      window.removeEventListener(OPEN_CONSULTATION_POPUP_EVENT, handleEarlyOpen);
      clearTimeout(preloadTimer);
    };
  }, [mountState.mounted]);

  if (!mountState.mounted) return null;
  return (
    <ConsultationPopupModal initialAutoDelayMs={mountState.remainingDelayMs} />
  );
}
