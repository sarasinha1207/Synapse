import type { ComponentType, SVGProps } from "react";
import { ArrowUpRight, AtSign, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/stc-ui/button";
import { Card, CardIcon } from "@/stc-ui/card";
import { Avatar } from "@/stc-ui/person-card";
import { Section } from "@/stc-ui/section";
import { InstagramIcon, LinkedinIcon } from "@/stc-ui/social-icons";
import { contactAside, contactCommunity, contactCoordinators, doubtForm } from "../content/contact";
import { team } from "../content/home";
import { reach } from "../content/site";
import { DoubtForm } from "./doubt-form";

/** Logo for each social account, by its label in reach.socials (fallback: @). */
const socialIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  Instagram: InstagramIcon,
  LinkedIn: LinkedinIcon,
};

/** Everyone in the team list with an email (the club's leads). */
const coordinators = team.members.filter((member) => member.email);

/**
 * The doubt form on the left; on the right the coordinators and other ways to reach the club, stretched to end
 * level with the form; below both, a full-width "Join our WhatsApp community" banner. Everything stacks on phones.
 */
export function ContactSection() {
  return (
    <Section id="doubts" aria-labelledby="doubt-form-title">
      {/* The form block as a whole sits in the middle of the page; the form's own text stays left-aligned, as forms should. */}
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[1.4fr_1fr]">
        {/* flex column: the form inside grows so this card ends exactly level with the two cards on the right. */}
        <Card interactive={false} className="flex flex-col gap-5 p-6 md:p-7">
          <h2 id="doubt-form-title" className="text-h3 font-semibold text-white">
            {doubtForm.title}
          </h2>
          <DoubtForm />
        </Card>

        <div className="flex flex-col gap-6">
          <Card interactive={false} className="gap-5 p-6 md:p-7">
            <h2 className="text-h3 font-semibold text-white">{contactCoordinators.title}</h2>
            <p className="text-[0.9375rem] text-on-dark-subtle">{contactCoordinators.text}</p>
            <ul className="grid gap-5">
              {coordinators.map((person) => (
                <li key={person.name} className="flex items-center gap-4">
                  <Avatar name={person.name} highlight className="size-12 text-base md:size-14 md:text-lg" />
                  <div className="min-w-0">
                    <p className="text-[1.0625rem] font-semibold text-white">{person.name}</p>
                    <p className="text-[0.9375rem] text-on-dark-subtle">{person.position}</p>
                    <a
                      href={`mailto:${person.email}`}
                      className="mt-1 inline-flex max-w-full items-start gap-1.5 text-[0.9375rem] font-medium text-brand-on-dark hover:underline"
                    >
                      <Mail aria-hidden className="mt-1 size-4 flex-none" />
                      {/* On a narrow screen a long address breaks right after the "@", not mid-word. */}
                      <span className="[overflow-wrap:anywhere]">
                        {person.email?.split("@")[0]}@<wbr />
                        {person.email?.split("@")[1]}
                      </span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          {/* Sized to its content (no stretching), so there is no empty space inside it. */}
          <Card interactive={false} className="gap-4 p-6">
            <h2 className="text-h3 font-semibold text-white">{contactAside.title}</h2>
            <ul className="grid gap-4 text-[0.9375rem]">
              {reach.emails.map(({ label, email }) => (
                <li key={email} className="flex gap-3">
                  <Mail aria-hidden className="mt-0.5 size-5 flex-none text-brand-on-dark" />
                  <span>
                    <a href={`mailto:${email}`} className="font-medium text-white hover:text-brand-on-dark hover:underline">
                      {email}
                    </a>
                    <span className="block text-sm text-on-dark-subtle">{label}</span>
                  </span>
                </li>
              ))}
              <li className="flex gap-3">
                <MapPin aria-hidden className="mt-0.5 size-5 flex-none text-brand-on-dark" />
                <span className="text-on-dark-muted">{reach.address}</span>
              </li>
            </ul>
            {/* Social accounts as a row of round logo buttons (44px, a comfortable touch target). */}
            <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
              <p className="mr-1 text-sm font-medium text-on-dark-subtle">Follow STC</p>
              <ul className="flex items-center gap-2.5">
                {reach.socials.map(({ label, note, href }) => {
                  const Icon = socialIcons[label] ?? AtSign;
                  return (
                    <li key={href}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${note} on ${label} (opens in a new tab)`}
                        title={label}
                        className="grid size-11 place-items-center rounded-full bg-white/8 text-brand-on-dark ring-1 ring-white/15 transition-colors hover:bg-brand/40 hover:text-white motion-reduce:transition-none"
                      >
                        <Icon className="size-5" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Card>
        </div>

        {/* Full-width, brand-tinted banner: text on the left, the join button on the right (stacked on phones). */}
        <Card
          interactive={false}
          className="flex flex-col gap-5 border-brand-on-dark/40 bg-brand/20 p-6 md:col-span-2 md:flex-row md:items-center md:justify-between md:p-7"
        >
          <div className="flex items-start gap-4">
            <CardIcon className="flex-none bg-white/10">
              <MessageCircle aria-hidden className="size-6" strokeWidth={1.75} />
            </CardIcon>
            <div className="grid gap-1">
              <h2 className="text-h3 font-semibold text-white">{contactCommunity.title}</h2>
              <p className="text-[0.9375rem] text-on-dark-muted">{contactCommunity.text}</p>
            </div>
          </div>
          <Button href={contactCommunity.action.href} external className="flex-none self-start md:self-center">
            <MessageCircle aria-hidden className="size-4" />
            {contactCommunity.action.label}
            <ArrowUpRight aria-hidden className="size-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
        </Card>
      </div>
    </Section>
  );
}
