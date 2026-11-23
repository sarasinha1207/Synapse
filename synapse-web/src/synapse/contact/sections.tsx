import { Mail, MapPin } from "lucide-react";
import { AppLink } from "@/stc-ui/app-link";
import { Card } from "@/stc-ui/card";
import { Avatar } from "@/stc-ui/person-card";
import { Section } from "@/stc-ui/section";
import { contactAside, contactCoordinators, contactSteps, doubtForm } from "../content/contact";
import { team } from "../content/home";
import { reach } from "../content/site";
import { DoubtForm } from "./doubt-form";

/** Everyone in the team list with an email (the club's leads). */
const coordinators = team.members.filter((member) => member.email);

/**
 * The doubt form on the left; on the right a stack of three cards (coordinators, other ways to reach the club, what
 * happens after sending) that fills the column beside the tall form. Everything stacks on phones.
 */
export function ContactSection() {
  return (
    <Section id="doubts" aria-labelledby="doubt-form-title">
      {/* The form block as a whole sits in the middle of the page; the form's own text stays left-aligned, as forms should. */}
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[1.4fr_1fr] md:items-start">
        <Card interactive={false} className="gap-5 p-6 md:p-7">
          <h2 id="doubt-form-title" className="text-h3 font-semibold text-white">
            {doubtForm.title}
          </h2>
          <DoubtForm />
        </Card>

        <div className="grid gap-6">
          <Card interactive={false} className="gap-4 p-6">
            <h2 className="text-h3 font-semibold text-white">{contactCoordinators.title}</h2>
            <p className="text-[0.9375rem] text-on-dark-subtle">{contactCoordinators.text}</p>
            <ul className="grid gap-4">
              {coordinators.map((person) => (
                <li key={person.name} className="flex items-center gap-3.5">
                  <Avatar name={person.name} highlight className="size-12 text-base" />
                  <div className="min-w-0">
                    <p className="font-semibold text-white">{person.name}</p>
                    <p className="text-sm text-on-dark-subtle">{person.position}</p>
                    <a
                      href={`mailto:${person.email}`}
                      className="mt-0.5 inline-flex max-w-full items-start gap-1.5 text-sm font-medium text-brand-on-dark hover:underline"
                    >
                      <Mail aria-hidden className="mt-0.5 size-4 flex-none" />
                      <span className="[overflow-wrap:anywhere]">{person.email}</span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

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
            <hr className="border-white/10" />
            <p className="text-[0.9375rem] text-on-dark-subtle">
              {contactAside.beforeAsking.text}{" "}
              <AppLink
                href={contactAside.beforeAsking.link.href}
                className="font-medium text-brand-on-dark underline-offset-4 hover:underline"
              >
                {contactAside.beforeAsking.link.label}
              </AppLink>
            </p>
          </Card>

          <Card interactive={false} className="gap-4 p-6">
            <h2 className="text-h3 font-semibold text-white">{contactSteps.title}</h2>
            {/* A real sequence, so it is a numbered list. */}
            <ol className="grid gap-3.5">
              {contactSteps.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-[0.9375rem] text-on-dark-muted">
                  <span
                    aria-hidden
                    className="grid size-7 flex-none place-items-center rounded-full bg-brand/25 text-sm font-semibold text-brand-on-dark ring-1 ring-white/10"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </Section>
  );
}
