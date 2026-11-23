export interface SceneColors {
  /** Light blue for lines and dots (the canvas's CSS text colour). */
  line: string;
  /** The amber accent, for the few bright highlights. */
  accent: string;
}

/**
 * A background animation. It is built for a canvas of the given size (in CSS pixels) and returns its draw function:
 * draw(true) advances the animation by one frame, draw(false) draws one still frame (for reduced motion).
 */
export type Scene = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  colors: SceneColors,
) => (moving: boolean) => void;

/**
 * Runs a scene on a canvas: sizes the canvas to its box (sharp on high-density screens), rebuilds the scene when the
 * size changes, animates with requestAnimationFrame, pauses while the tab is hidden, and only draws one still frame
 * for visitors who prefer reduced motion. Returns a function that stops everything.
 */
export function runCanvas(canvas: HTMLCanvasElement, scene: Scene): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const css = getComputedStyle(canvas);
  const colors: SceneColors = {
    line: css.color || "#a5baf0",
    accent: css.getPropertyValue("--accent").trim() || "#f5b301",
  };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let draw: (moving: boolean) => void = () => {};
  let frame = 0;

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

  // Also fires once at the start, which builds the scene the first time.
  const resize = new ResizeObserver(() => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr); // resizing also clears the canvas and resets its drawing state
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw = scene(ctx, width, height, colors);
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
}
