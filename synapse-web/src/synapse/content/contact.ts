/** Contact Us page copy: the doubt form, the coordinators card and "other ways to reach us". */
import { reach } from "./site";

export const contactHeader = {
  before: "Got a doubt? ",
  accent: "Ask us",
  lead: "Stuck on a concept, a quiz question or a shared material? Send it here and a Synapse member will reply by email.",
};

/** The topics people can pick. `value` is what is sent to you; `label` is what people see. */
export const doubtTopics = [
  { value: "concept", label: "A concept (AI, ML or deep learning)" },
  { value: "quiz", label: "A quiz or its leaderboard" },
  { value: "material", label: "Shared revision material" },
  { value: "event", label: "An event" },
  { value: "other", label: "Something else" },
] as const;

const fallbackEmail = reach.emails[0].email;

export const doubtForm = {
  title: "Submit a doubt",
  fields: {
    name: { label: "Your name" },
    email: { label: "Your email", hint: "We will reply to this address." },
    topic: { label: "What is it about?", placeholder: "Choose a topic" },
    message: { label: "Your doubt" },
  },
  submit: "Send doubt",
  sending: "Sending…",
  messages: {
    success: "Thanks! Your doubt has been sent. A Synapse member will reply by email.",
    validation: "Some details need fixing. Please check the highlighted fields.",
    notConfigured: `Doubt submissions are not switched on yet. Please email us at ${fallbackEmail} instead.`,
    deliveryFailed: `We could not send your doubt just now. Please try again, or email us at ${fallbackEmail}.`,
  },
};

/** The people who lead the club come from the team list in home.ts (everyone there with an email). */
export const contactCoordinators = {
  title: "Talk to a coordinator",
  text: "For questions about the club or its events, write to a coordinator directly.",
};

/** The club's WhatsApp community: a highlighted card at the top of the right column on the Contact page. */
export const contactCommunity = {
  title: "Join our WhatsApp community",
  text: "Stay up to date with Synapse and talk with other members.",
  action: { label: "Join on WhatsApp", href: "https://chat.whatsapp.com/HLobDBgihPtDDuvktFfpOr" },
};

export const contactAside = {
  title: "Other ways to reach us",
};
