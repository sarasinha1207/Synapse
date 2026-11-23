import { Card } from "./card";
import { cn } from "@/lib/utils";

interface PersonCardProps {
  name: string;
  /** For example "Coordinator" or "Member". */
  position: string;
  /** Fill the avatar with the brand colour. Used for the people who lead the club. */
  highlight?: boolean;
}

/** Up to two capital letters from a name: first and last word ("Md Huzaifa Ansari" -> "MA"). */
function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

/**
 * Round initials avatar (swap for a photo later). Decorative: the name beside it says who it is.
 * `highlight` fills it with the brand colour and an amber ring, for the people who lead the club.
 */
export function Avatar({ name, highlight = false, className }: { name: string; highlight?: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-14 flex-none place-items-center rounded-full text-lg font-bold",
        highlight ? "bg-brand text-on-brand ring-2 ring-accent ring-offset-2 ring-offset-surface" : "bg-brand/25 text-brand-on-dark",
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}

/** A team member: avatar, name and position. */
export function PersonCard({ name, position, highlight = false }: PersonCardProps) {
  return (
    <Card interactive={false} className="flex h-full items-center gap-4 p-5">
      <Avatar name={name} highlight={highlight} />
      <div className="min-w-0">
        <h3 className="text-h4 font-semibold text-white">{name}</h3>
        <p
          className={cn(
            "stc-label mt-1.5 inline-block rounded-full px-3 py-1 text-label font-semibold",
            highlight ? "bg-brand/25 text-brand-on-dark" : "bg-white/8 text-on-dark-subtle",
          )}
        >
          {position}
        </p>
      </div>
    </Card>
  );
}
