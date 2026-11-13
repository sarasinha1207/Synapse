import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { SynapseFooter, SynapseNav } from "@/synapse/chrome";
import { NeuralBackground } from "@/synapse/neural-background";
import "./globals.css";

// DM Sans = body text, UI and the Synapse wordmark. Fraunces (a soft serif) = every heading; its optical-size
// axis gives big headings sharper, higher-contrast letterforms and small ones sturdier shapes.
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], axes: ["opsz"], variable: "--font-fraunces", display: "swap" });

const description =
  "Synapse is the AI, ML and deep learning club of the Student Technical Council, IIT Patna. Hands-on projects, shared revision material, quizzes and events.";

export const metadata: Metadata = {
  // Pages set their own `title`; the template adds the club name after it ("Resources | Synapse").
  title: {
    default: "Synapse | AI, ML & Deep Learning Club, STC IIT Patna",
    template: "%s | Synapse",
  },
  description,
  openGraph: {
    title: "Synapse | The AI/ML Club, STC IIT Patna",
    description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#141c4b", // = --page-1, the dark blue at the top of every page (stc-ui/tokens.css)
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-club selects the club theme (src/synapse/theme.css). Event pages would add data-event here.
    // data-scroll-behavior tells Next to pause our `scroll-behavior: smooth` during page changes, so a new page
    // opens at its top instead of animating from the old scroll position.
    <html
      lang="en"
      data-club="synapse"
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} ${fraunces.variable}`}
    >
      <body>
        {/* Reveal animations start hidden; without JavaScript, show everything. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-stc focus:bg-ink focus:px-4 focus:py-2.5 focus:text-white"
        >
          Skip to content
        </a>
        {/* Animated background behind every page's content; the solid nav and footer cover it. */}
        <NeuralBackground />
        <SynapseNav />
        {children}
        <SynapseFooter />
      </body>
    </html>
  );
}
