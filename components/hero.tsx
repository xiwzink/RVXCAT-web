import { site } from "@/lib/site"
import { CatMark, GithubMark, RobloxMark, XLogo } from "./brand"

export function Hero() {
  return (
    <section id="top" className="stud-grid border-b-2 border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div className="rise flex flex-col items-start gap-6">
          <p className="rounded-md border-2 border-border bg-accent px-3 py-1 text-sm font-bold text-accent-foreground shadow-block">
            Open source &middot; EUPL-1.2
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-balance md:text-7xl">
            A Roblox browser extension.
          </h1>
          <p className="max-w-md text-lg text-pretty text-muted-foreground">
            RVXCat lives in your browser and works with the Roblox website. Free, open source and built in the open.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.links.source}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-md border-2 border-border bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-block transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <GithubMark className="size-5" />
              View on GitHub
            </a>
            <a
              href={site.links.x}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-md border-2 border-border bg-card px-5 py-3 font-semibold shadow-block transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <XLogo className="size-5" />
              Follow on X
            </a>
            <a
              href={site.links.roblox}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-md border-2 border-border bg-accent px-5 py-3 font-semibold text-accent-foreground shadow-block transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <RobloxMark className="size-5" />
              Follow on Roblox
            </a>
          </div>
        </div>

        <div className="rise flex justify-center" style={{ animationDelay: "0.12s" }} aria-hidden="true">
          <div className="w-full max-w-md overflow-hidden rounded-lg border-2 border-border bg-card shadow-block-lg">
            <div className="flex items-center gap-2 border-b-2 border-border bg-muted px-4 py-3">
              <span className="size-3 rounded-sm border-2 border-border bg-card" />
              <span className="size-3 rounded-sm border-2 border-border bg-card" />
              <span className="size-3 rounded-sm border-2 border-border bg-card" />
              <span className="ml-3 flex-1 rounded-sm border-2 border-border bg-card px-3 py-0.5 text-xs font-medium text-muted-foreground">
                roblox.com
              </span>
              <span className="flex size-7 items-center justify-center rounded-sm border-2 border-border bg-primary text-primary-foreground">
                <CatMark className="size-4" />
              </span>
            </div>
            <div className="flex flex-col gap-4 p-5">
              <div className="flex items-center gap-4">
                <span className="flex size-20 items-center justify-center rounded-lg border-2 border-border bg-primary text-primary-foreground shadow-block">
                  <CatMark className="size-12" />
                </span>
                <div className="flex flex-1 flex-col gap-2">
                  <span className="h-4 w-3/4 rounded-sm bg-foreground" />
                  <span className="h-3 w-1/2 rounded-sm bg-muted" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <span className="aspect-square rounded-md border-2 border-border bg-accent" />
                <span className="aspect-square rounded-md border-2 border-border bg-muted" />
                <span className="aspect-square rounded-md border-2 border-border bg-muted" />
              </div>
              <span className="h-3 w-full rounded-sm bg-muted" />
              <span className="h-3 w-2/3 rounded-sm bg-muted" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
