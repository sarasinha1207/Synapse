import { CalendarDays, Clock, Info, Mic, MonitorPlay } from "lucide-react";
import { Card } from "./card";
import { InfoRow } from "./info-row";

export interface EventCardProps {
  /** The event heading. */
  title: string;
  about: string;
  speaker: string;
  /** Already formatted, e.g. "15 Dec 2026". */
  date: string;
  /** Already formatted, e.g. "6:00 PM IST". */
  time: string;
  platform: string;
  status: "Upcoming" | "Past";
  /** Marks draft content. Remove the flag when the event is real. */
  sample?: boolean;
}

/** A webinar or event: heading, then Date, Time, Platform, Speaker and About, each with its own icon (when and where first). */
export function EventCard({ title, about, speaker, date, time, platform, status, sample }: EventCardProps) {
  return (
    <Card className="flex h-full flex-col gap-5 p-6">
      <div className="grid gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="stc-label inline-flex items-center gap-2 rounded-full bg-brand/25 px-3 py-1.5 text-label font-semibold text-brand-on-dark">
            {status === "Upcoming" ? <span aria-hidden className="size-1.5 rounded-full bg-accent" /> : null}
            {status}
          </span>
          {sample ? (
            <span className="stc-label rounded-full border border-white/25 px-3 py-1.5 text-label font-medium text-on-dark-subtle">Sample</span>
          ) : null}
        </div>
        <h3 className="text-h3 font-semibold text-white">{title}</h3>
      </div>
      <dl className="grid gap-4 border-t border-white/10 pt-5">
        <InfoRow icon={CalendarDays} label="Date">
          {date}
        </InfoRow>
        <InfoRow icon={Clock} label="Time">
          {time}
        </InfoRow>
        <InfoRow icon={MonitorPlay} label="Platform">
          {platform}
        </InfoRow>
        <InfoRow icon={Mic} label="Speaker">
          {speaker}
        </InfoRow>
        <InfoRow icon={Info} label="About">
          <span className="font-normal text-on-dark-muted">{about}</span>
        </InfoRow>
      </dl>
    </Card>
  );
}
