export const site = {
  name: "RVXCat",
  tagline: "A Roblox browser extension.",
  description:
    "RVXCat is an open source browser extension for Roblox, licensed under the EUPL-1.2. Not affiliated with Roblox.",
  links: {
    x: "https://x.com/RVXCat",
    xHandle: "@RVXCat",
    roblox:
      "https://www.roblox.com/share?code=20e3438474e8af4199e0cc4022158ea7&type=Profile&source=ProfileShare&stamp=1797528025256",
    source: "https://github.com/xiwzink/RVXCat",
    issues: "https://github.com/xiwzink/RVXCat/issues",
    license: "https://github.com/xiwzink/RVXCat/blob/main/LICENSE",
    discord: "" as string,
  },
} as const

export const features = [
  {
    title: "Lives in your browser",
    body: "RVXCat runs right on the Roblox website. No separate app, no extra launcher — install it and keep browsing like you always do.",
  },
  {
    title: "Open source, top to bottom",
    body: "Every line of code is public. Read it, audit it, fork it, or send a pull request. Nothing is hidden behind a build step you can't see.",
  },
  {
    title: "Lightweight by design",
    body: "Built to stay out of the way. RVXCat adds what it needs to the page and nothing more, so Roblox stays fast.",
  },
  {
    title: "Made by the community",
    body: "RVXCat is an independent project shaped by the people who use it. Ideas, bug reports and feedback are always welcome on X.",
  },
] as const

export type Faq = {
  q: string
  a: string
  link?: { label: string; href: string }
}

export const faqs: readonly Faq[] = [
  {
    q: "Is RVXCat made by Roblox?",
    a: "No. RVXCat is an independent, community project and is not affiliated with, endorsed by, or sponsored by Roblox Corporation.",
  },
  {
    q: "Is RVXCat safe?",
    a: "We think so, but don't just take our word for it. RVXCat is fully open source, so you can read the source code yourself, check exactly what it does, and decide whether you trust it before installing.",
    link: {
      label: "View the source code on GitHub",
      href: site.links.source,
    },
  },
  {
    q: "Can I contribute or report a bug?",
    a: "Yes. Anyone can open an issue with a bug report or an idea, or send a pull request with a fix. The whole project lives on GitHub.",
    link: {
      label: "Open an issue on GitHub",
      href: site.links.issues,
    },
  },
  {
    q: "Is it free?",
    a: "Yes. RVXCat is free and open source software released under the European Union Public Licence, version 1.2 (EUPL-1.2).",
  },
  {
    q: "Is RVXCat available on Mozilla Firefox?",
    a: "Yes. RVXCat is available for Firefox through Mozilla Add-ons.",
  },
  {
    q: "Does RVXCat have a Discord server?",
    a: site.links.discord
      ? "Yes. Join the community server to chat, share ideas, get help and follow what's coming next."
      : "Yes, RVXCat has a Discord community. The invite link is being added here shortly.",
    link: site.links.discord
      ? { label: "Join the Discord server", href: site.links.discord }
      : undefined,
  },
  {
    q: "What does the EUPL-1.2 license mean for me?",
    a: "The EUPL is the European Union's own open source licence, published by the European Commission and legally valid in every official EU language, including Spanish. You can use, study, modify and share RVXCat freely. If you distribute a modified version, it must stay open source under the EUPL or a compatible licence.",
  },
  {
    q: "Where can I get updates or report a problem?",
    a: "Follow @RVXCat on X for release news, or follow the developer on Roblox. Reach out on X or open an issue on GitHub with bug reports or feature ideas.",
  },
] as const
