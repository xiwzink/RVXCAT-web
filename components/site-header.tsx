import { site } from "@/lib/site"
import { GithubMark, Wordmark, XLogo } from "./brand"

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"

export function SiteHeader() {
  return (
    <header className="border-b-2 border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a href="#top" aria-label="RVXCat home" className={focusRing}>
          <Wordmark />
        </a>
        <nav aria-label="Main" className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm font-medium md:flex">
            <li>
              <a href="#features" className="hover:text-primary">
                Features
              </a>
            </li>
            <li>
              <a href="#open-source" className="hover:text-primary">
                Open source
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-primary">
                FAQ
              </a>
            </li>
          </ul>
          <div className="flex items-center gap-3">
            <a
              href={site.links.source}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="RVXCat on GitHub"
              className={`flex items-center gap-2 rounded-md border-2 border-border bg-card px-3 py-2 text-sm font-semibold shadow-block transition-transform hover:-translate-y-0.5 ${focusRing}`}
            >
              <GithubMark className="size-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a
              href={site.links.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="RVXCat on X"
              className={`flex items-center gap-2 rounded-md border-2 border-border bg-foreground px-3 py-2 text-sm font-semibold text-background shadow-block transition-transform hover:-translate-y-0.5 ${focusRing}`}
            >
              <XLogo className="size-4" />
              <span className="hidden sm:inline">{site.links.xHandle}</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
