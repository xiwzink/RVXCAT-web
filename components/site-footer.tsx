import { site } from "@/lib/site"
import { Wordmark } from "./brand"

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-border bg-foreground text-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3">
          <div className="[&_span]:text-background">
            <Wordmark />
          </div>
          <p className="max-w-md text-sm opacity-70">
            Open source under the EUPL-1.2. RVXCat is not affiliated with, endorsed by, or sponsored by Roblox
            Corporation.
          </p>
        </div>
        <ul className="flex gap-6 text-sm font-medium">
          <li>
            <a href={site.links.source} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              GitHub
            </a>
          </li>
          <li>
            <a href={site.links.x} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              X
            </a>
          </li>
          <li>
            <a href={site.links.roblox} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              Roblox
            </a>
          </li>
          <li>
            <a href={site.links.license} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              Licence
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
