/**
 * Site-wide content: club name, navigation, footer, contact details.
 * Per-page copy is in home.ts, resources.ts and contact.ts next to this file.
 */
import type { FooterColumn, FooterContact } from "@/stc-ui/site-footer";
import type { NavLink } from "@/stc-ui/site-nav";

export const club = {
  name: "Synapse",
  tagline: "The AI/ML Club",
} as const;

/** Four pages: Home, Events, Resources, Contact Us (Contact Us is the button at the right of the nav). */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events" },
  { label: "Resources", href: "/resources" },
];
export const contactCta: NavLink = { label: "Contact Us", href: "/contact" };

/** How to reach the club. Source: the TATVA and STC pages on stciitphybrid.in. TODO: add Synapse's own email and socials. */
export const reach = {
  address: "IIT Patna, Bihta, Patna - 801106",
  emails: [
    { label: "TATVA", email: "tatva@iitp.ac.in" },
    { label: "STC", email: "stc_iitp@iitp.ac.in" },
  ],
  /** STC's social accounts: on the Contact page ("Other ways to reach us") and in the footer's STC column. */
  socials: [
    { label: "Instagram", note: "STC", href: "https://www.instagram.com/stc_iitp_cet/" },
    {
      label: "LinkedIn",
      note: "STC",
      href: "https://www.linkedin.com/company/stc-iitp-hybrid-programs/posts/?feedView=all",
    },
  ],
};

/** The 404 page (app/not-found.tsx), shown for any address that does not exist. */
export const notFoundPage = {
  eyebrow: "Error 404",
  before: "We couldn't find ",
  accent: "that page",
  lead: "The link may be old or mistyped. Try the home page, or browse the shared resources.",
  primary: { label: "Go to the home page", href: "/" },
  secondary: { label: "Browse resources", href: "/resources" },
};

export const footer = {
  blurb: "A TATVA sub-club of the Student Technical Council, IIT Patna Hybrid Programs.",
  columns: [
    {
      title: "Synapse",
      links: [
        { label: "Home", href: "/" },
        { label: "Events", href: "/events" },
        { label: "Resources", href: "/resources" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "STC",
      links: [
        { label: "Student Technical Council", href: "https://www.stciitphybrid.in/" },
        { label: "TATVA wing", href: "https://www.stciitphybrid.in/wings/tatva" },
        { label: "STC events", href: "https://www.stciitphybrid.in/events" },
        ...reach.socials.map((social) => ({ label: `${social.note} on ${social.label}`, href: social.href })),
      ],
    },
  ] satisfies FooterColumn[],
  contact: {
    title: "Contact",
    lines: [
      { text: reach.address },
      ...reach.emails.map(({ label, email }) => ({ text: email, href: `mailto:${email}`, note: label })),
    ],
  } satisfies FooterContact,
};
