import { Reveal } from "@/stc-ui/reveal";
import { Section } from "@/stc-ui/section";
import { SectionHead } from "@/stc-ui/section-head";
import { cn } from "@/lib/utils";
import { roadmap } from "../content/roadmap";

/** Stops per row on a wide screen. Rows alternate direction, joined by U-turns: a winding S-curve. */
const perRow = 3;

/**
 * The learning path as numbered circular stops on one continuous track.
 * - Wide screens (lg): a snake grid. Row 1 runs left to right, row 2 right to left, and so on. Each stop draws its own
 *   piece of track: half-lines left and right of its circle, plus a U-turn at the end of a row. The list stays in
 *   reading order (01, 02, …) for screen readers; only the visual grid position changes.
 * - Smaller screens: one column with a vertical track down the left.
 * The track pieces sit at the circle's centre (top-8 = half the 4rem circle) and are purely decorative.
 */
export function Roadmap() {
  const { steps, ...head } = roadmap;
  return (
    <Section id="roadmap" aria-labelledby="roadmap-title">
      <SectionHead headingId="roadmap-title" {...head} />
      {/* lg:gap-y-14 (3.5rem) is also in the U-turn height below; px-12 leaves room for the U-turns. */}
      <ol className="mx-auto max-w-xl lg:grid lg:max-w-none lg:grid-cols-3 lg:gap-y-14 lg:px-12">
        {steps.map((step, i) => {
          const row = Math.floor(i / perRow);
          const pos = i % perRow;
          const reversed = row % 2 === 1;
          const last = i === steps.length - 1;
          // Track toward the previous stop (none at a row start: the U-turn arrives there) and toward the next one
          // (none at a row end: the U-turn leaves from there).
          const lineIn = pos > 0;
          const lineOut = pos < perRow - 1 && !last;
          const turn = pos === perRow - 1 && !last;
          const lineLeft = reversed ? lineOut : lineIn;
          const lineRight = reversed ? lineIn : lineOut;

          return (
            <li
              key={step.title}
              className="relative pb-10 last:pb-0 lg:pb-0"
              style={{ gridRow: row + 1, gridColumn: reversed ? perRow - pos : pos + 1 }}
            >
              {/* Small screens: vertical track from this circle to the next. */}
              {!last ? (
                <span aria-hidden className="absolute top-8 bottom-0 left-8 w-1.5 -translate-x-1/2 bg-brand lg:hidden" />
              ) : null}
              {i > 0 ? (
                <span aria-hidden className="absolute top-0 left-8 h-8 w-1.5 -translate-x-1/2 bg-brand lg:hidden" />
              ) : null}

              {/* Wide screens: horizontal track and U-turns. */}
              {lineLeft ? (
                <span aria-hidden className="absolute top-8 right-1/2 left-0 hidden h-1.5 -translate-y-1/2 bg-brand lg:block" />
              ) : null}
              {lineRight ? (
                <span aria-hidden className="absolute top-8 right-0 left-1/2 hidden h-1.5 -translate-y-1/2 bg-brand lg:block" />
              ) : null}
              {turn ? (
                // From this circle's centre out past the column, round, and back to the next row's circle, which sits
                // in the same column. Height = this row + the row gap (3.5rem) + the border width, so the bottom
                // border lands on the next row's track.
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute top-[calc(2rem-3px)] hidden h-[calc(100%+3.5rem+6px)] border-y-[6px] border-brand lg:block",
                    reversed
                      ? "right-1/2 -left-12 rounded-l-full border-l-[6px]"
                      : "-right-12 left-1/2 rounded-r-full border-r-[6px]",
                  )}
                />
              ) : null}

              <Reveal delay={pos * 0.08} className="relative flex gap-5 lg:block lg:px-4 lg:text-center">
                <span className="grid size-16 flex-none place-items-center rounded-full bg-surface font-display text-xl font-semibold text-white tabular-nums ring-[5px] ring-brand-on-dark lg:mx-auto">
                  <span className="sr-only">Step </span>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="grid min-w-0 content-start gap-2 pt-2 lg:mt-4 lg:justify-items-center lg:pt-0">
                  <p className="stc-label text-label font-semibold text-brand-on-dark">{step.subtitle}</p>
                  <h3 className="text-h4 font-semibold text-balance text-white">{step.title}</h3>
                  <ul className="mt-1 flex flex-wrap gap-1.5 lg:justify-center">
                    {step.topics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded-full bg-white/6 px-2.5 py-1 text-[0.8125rem] text-on-dark-muted ring-1 ring-white/10"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
