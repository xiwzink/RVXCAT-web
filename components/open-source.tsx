import { site } from "@/lib/site"
import { GithubMark } from "./brand"

export function OpenSource() {
  return (
    <section id="open-source" className="scroll-mt-4 border-b-2 border-border bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between md:py-24">
        <div className="flex max-w-xl flex-col gap-4">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
            Open source under the EUPL-1.2
          </h2>
          <p className="text-lg text-pretty opacity-90">
            RVXCat is released under the European Union Public Licence v1.2 (EUPL-1.2), the official open source licence
            of the European Union, published by the European Commission and available in all EU languages. Read the
            code, open an issue, or contribute on GitHub.
          </p>
          <p className="text-sm opacity-80">RVXCat is not affiliated with Roblox.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <a
            href={site.links.source}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-md border-2 border-border bg-accent px-5 py-3 font-semibold text-accent-foreground shadow-block transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <GithubMark className="size-5" />
            Source code
          </a>
          <a
            href={site.links.license}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-md border-2 border-border bg-card px-5 py-3 font-semibold text-card-foreground shadow-block transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Read the licence
          </a>
          <a
            href={site.links.licenseEs}
            target="_blank"
            rel="noopener noreferrer"
            lang="es"
            hrefLang="es"
            className="flex items-center justify-center rounded-md border-2 border-border bg-card px-5 py-3 font-semibold text-card-foreground shadow-block transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Licencia en español
          </a>
        </div>
      </div>
    </section>
  )
}
