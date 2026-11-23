"use client";

import { useEffect, useRef } from "react";
import { networkScene } from "./backgrounds/network";
import { runCanvas } from "./backgrounds/run-canvas";

/**
 * The animated background of the whole site: one canvas fixed to the screen, behind every page's content (-z-10),
 * running the neural-network animation (backgrounds/network.ts). The solid header and footer paint over it.
 */
export function SiteBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    return runCanvas(canvas, networkScene);
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 size-full text-brand-on-dark"
    />
  );
}
