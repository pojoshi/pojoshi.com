import type { SvgComponent } from "astro/types"
import Email from "@/assets/icons/email.svg"
import GitHub from "@/assets/icons/github.svg"
import LinkedIn from "@/assets/icons/linkedin.svg"
import Scholar from "@/assets/icons/scholar.svg"

// ---------------------------------------------------------------------------
// SITE
// ---------------------------------------------------------------------------

export const SITE = {
  title: "Pooja Joshi",
  shortTitle: "pojoshi",
  description:
    "Backend & platform engineer building distributed systems, AI infrastructure, and security tooling at scale.",
  locale: "en-US",
  dir: "ltr",
  defaultPageImage: "/static/opengraph-image.jpg",
} as const

export const POSITIONING =
  "I'm a backend and platform engineer who likes turning ambiguous, high-stakes problems into systems people can actually rely on. Over the past three years, I've designed and owned the distributed infrastructure behind a cybersecurity platform processing 300K+ assets a week, often starting from a blank page, with no existing playbook to follow. I care as much about the elegance of a solution as its impact: cutting cost, cutting noise, and giving people signal they can trust."

export const TAGLINE = "Software Engineer @ CTM360® | Backend, Distributed Systems & AI"

export const CURRENT_ROLE = {
  role: "Software Engineer",
  company: "CTM360®",
}

// ---------------------------------------------------------------------------
// SOCIALS
// ---------------------------------------------------------------------------

export const SOCIALS: { href: string; label: string; icon: SvgComponent }[] = [
  { href: "mailto:hello@pojoshi.com", label: "Say Hi", icon: Email },
  { href: "https://github.com/pojoshi", label: "GitHub", icon: GitHub },
  { href: "https://www.linkedin.com/in/pojoshi-tech", label: "LinkedIn", icon: LinkedIn },
  {
    href: "https://scholar.google.com/citations?hl=en&user=3Dkx2sQAAAAJ",
    label: "Research",
    icon: Scholar,
  },
]
