"use client";

import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/shared/brand-logo";

type CinematicLoaderProps = {
  mode?: "intro" | "transition";
};

export function CinematicLoader({ mode = "transition" }: CinematicLoaderProps) {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (mode !== "intro") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const exitTimer = window.setTimeout(() => setExiting(true), reducedMotion ? 0 : 3_000);
    const removeTimer = window.setTimeout(() => setVisible(false), reducedMotion ? 140 : 3_620);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, [mode]);

  if (mode === "transition") {
    return (
      <div className="shade-cinematic-transition" role="status" aria-live="polite" aria-label="Loading page">
        <span className="shade-cinematic-transition__line" aria-hidden="true" />
      </div>
    );
  }

  if (!visible) return null;

  return (
    <div
      className={`shade-cinematic-loader${exiting ? " is-exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Shade Studios"
    >
      <div className="shade-cinematic-loader__stage">
        <span className="shade-cinematic-loader__glow" aria-hidden="true" />
        <span className="shade-cinematic-loader__orbit shade-cinematic-loader__orbit--outer" aria-hidden="true" />
        <span className="shade-cinematic-loader__orbit shade-cinematic-loader__orbit--inner" aria-hidden="true" />
        <div className="shade-cinematic-loader__wordmark-window">
          <BrandLogo alt="" className="shade-cinematic-loader__wordmark" loading="eager" />
        </div>
        <p className="shade-cinematic-loader__caption" aria-hidden="true">A CREATIVE PRACTICE IN MOTION</p>
        <span className="shade-cinematic-loader__progress" aria-hidden="true"><span /></span>
      </div>
    </div>
  );
}
