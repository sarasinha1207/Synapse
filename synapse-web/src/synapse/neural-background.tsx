"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Star {
  x: number;
  y: number;
  r: number;
  /** Twinkle phase and speed, so the stars do not pulse together. */
  phase: number;
  speed: number;
}

interface Pulse {
  from: Node;
  to: Node;
  /** 0 -> 1 along the link. */
  t: number;
}

interface Meteor {
  x: number;
  y: number;
  /** Frames left before it has faded away. */
  life: number;
}

/** Nodes closer than this (px) are joined by a line. */
const LINK = 150;
const METEOR_LIFE = 70;

/**
 * The animated background of the whole site: one fixed canvas behind every page, under the content.
 * Four kinds of motion, all small or line-based so the dark page stays clean (no light patches):
 *  1. a slowly drifting neural network (faint nodes and links),
 *  2. signals in the accent colour running along the links, like synapses firing,
 *  3. twinkling star specks,
 *  4. now and then a shooting star.
 * The header and footer are solid, so they cover it. Draws one still frame for visitors who prefer reduced motion,
 * and stops while the tab is hidden.
 */
export function NeuralBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(canvas);
    // Lines and nodes use the canvas's CSS text colour (light blue); signals use the accent.
    const line = css.color || "#a5baf0";
    const accent = css.getPropertyValue("--accent").trim() || "#f5b301";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let nodes: Node[] = [];
    let stars: Star[] = [];
    let pulses: Pulse[] = [];
    let meteors: Meteor[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let tick = 0;

    // Fit the canvas to the screen (sharp on high-density screens) and scatter nodes and stars by screen area.
    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const area = width * height;
      nodes = Array.from({ length: Math.round(Math.min(85, area / 15000)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      }));
      stars = Array.from({ length: Math.round(Math.min(160, area / 8000)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.4 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        speed: 0.01 + Math.random() * 0.03,
      }));
      pulses = [];
      meteors = [];
    };

    const draw = (moving: boolean) => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      // 3. Twinkling stars.
      ctx.fillStyle = "#ffffff";
      for (const star of stars) {
        ctx.globalAlpha = moving ? 0.12 + 0.38 * (0.5 + 0.5 * Math.sin(tick * star.speed + star.phase)) : 0.3;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 1. The network: move the nodes, then join near neighbours.
      if (moving) {
        for (const node of nodes) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }
      }
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      nodes.forEach((a, i) => {
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > LINK) continue;
          ctx.globalAlpha = (1 - distance / LINK) * 0.22;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          if (moving && pulses.length < 7 && Math.random() < 0.0009) pulses.push({ from: a, to: b, t: 0 });
        }
      });
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = line;
      for (const node of nodes) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Signals travelling along links.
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

      // 4. A shooting star every few seconds: a short fading streak heading down and to the right.
      if (moving && meteors.length < 2 && Math.random() < 0.004) {
        meteors.push({ x: Math.random() * width * 0.8, y: Math.random() * height * 0.4, life: METEOR_LIFE });
      }
      ctx.lineWidth = 1.5;
      meteors = meteors.filter((meteor) => {
        meteor.x += 7;
        meteor.y += 3.5;
        meteor.life--;
        if (meteor.life <= 0) return false;
        const tail = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x - 110, meteor.y - 55);
        tail.addColorStop(0, "rgb(255 255 255 / 0.8)");
        tail.addColorStop(1, "rgb(255 255 255 / 0)");
        ctx.globalAlpha = meteor.life / METEOR_LIFE;
        ctx.strokeStyle = tail;
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(meteor.x - 110, meteor.y - 55);
        ctx.stroke();
        return true;
      });
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw(true);
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const update = () => {
      if (still) return;
      if (!document.hidden) {
        if (!frame) loop();
      } else {
        stop();
      }
    };

    // Also fires once at the start, which does the first setup.
    const resize = new ResizeObserver(() => {
      setup();
      draw(false);
      update();
    });
    resize.observe(canvas);
    document.addEventListener("visibilitychange", update);

    return () => {
      stop();
      resize.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  // Fixed to the screen and behind everything (-z-10). The solid header and footer paint over it.
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 size-full text-brand-on-dark"
    />
  );
}
