"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Pulse {
  from: Node;
  to: Node;
  /** 0 -> 1 along the link. */
  t: number;
}

/** Nodes closer than this (px) are joined by a line. */
const LINK = 150;

/**
 * Decorative background for the hero: a slowly drifting "neural network". Nearby nodes are joined by faint lines,
 * and now and then a signal in the accent colour travels along a link, like a synapse firing.
 * - Draws one still frame for visitors who prefer reduced motion.
 * - Stops animating while the hero is off screen or the tab is hidden, so it costs nothing while people read on.
 */
export function NeuralField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(canvas);
    const brand = css.getPropertyValue("--brand").trim() || "#2740c8";
    const accent = css.getPropertyValue("--accent").trim() || "#f5b301";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let onScreen = true;

    // Fit the canvas to its box (sharp on high-density screens) and scatter a node per ~14,000 px², at most 70.
    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = Array.from({ length: Math.round(Math.min(70, (width * height) / 14000)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      }));
      pulses = [];
    };

    const draw = (moving: boolean) => {
      ctx.clearRect(0, 0, width, height);

      if (moving) {
        for (const node of nodes) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }
      }

      ctx.strokeStyle = brand;
      ctx.lineWidth = 1;
      nodes.forEach((a, i) => {
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > LINK) continue;
          ctx.globalAlpha = (1 - distance / LINK) * 0.35;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          if (moving && pulses.length < 3 && Math.random() < 0.0005) pulses.push({ from: a, to: b, t: 0 });
        }
      });

      ctx.globalAlpha = 0.6;
      ctx.fillStyle = brand;
      for (const node of nodes) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 10;
      pulses = pulses.filter((pulse) => {
        pulse.t += 0.012;
        if (pulse.t >= 1) return false;
        ctx.beginPath();
        ctx.arc(
          pulse.from.x + (pulse.to.x - pulse.from.x) * pulse.t,
          pulse.from.y + (pulse.to.y - pulse.from.y) * pulse.t,
          2.5,
          0,
          Math.PI * 2,
        );
        ctx.fill();
        return true;
      });
      ctx.shadowBlur = 0;
    };

    const tick = () => {
      draw(true);
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const update = () => {
      if (still) return;
      if (onScreen && !document.hidden) {
        if (!frame) tick();
      } else {
        stop();
      }
    };

    // Also fires once at the start, which does the first setup.
    const resize = new ResizeObserver(() => {
      setup();
      draw(false);
    });
    resize.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    visibility.observe(canvas);
    document.addEventListener("visibilitychange", update);

    return () => {
      stop();
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
