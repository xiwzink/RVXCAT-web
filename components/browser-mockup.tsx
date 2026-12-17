import { Lock, Puzzle } from "lucide-react"
import { CatMark } from "./brand"

const tiles = Array.from({ length: 6 }, (_, i) => i)

export function BrowserMockup() {
  return (
    <figure className="relative">
      <div
        role="img"
        aria-label="Illustration of a browser window showing the RVXCat extension panel open on top of a game listing page"
        className="overflow-hidden rounded-xl border-2 border-border bg-card shadow-block-lg"
      >
        <div className="flex items-center gap-3 border-b-2 border-border bg-muted px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-3 rounded-full border-2 border-border bg-card" />
            <span className="size-3 rounded-full border-2 border-border bg-card" />
            <span className="size-3 rounded-full border-2 border-border bg-card" />
          </div>
          <div className="flex flex-1 items-center gap-2 rounded-md border-2 border-border bg-card px-3 py-1 text-xs text-muted-foreground">
            <Lock className="size-3" aria-hidden="true" />
            roblox.com/discover
          </div>
          <span className="flex size-7 items-center justify-center rounded-md border-2 border-border bg-primary text-primary-foreground">
            <CatMark className="size-4" />
          </span>
          <Puzzle className="size-4 text-muted-foreground" aria-hidden="true" />
        </div>

        <div className="relative p-4">
          <div className="grid grid-cols-3 gap-3" aria-hidden="true">
            {tiles.map((i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="aspect-square rounded-md border-2 border-border bg-muted" />
                <div className="h-2 w-4/5 rounded-full bg-muted" />
                <div className="h-2 w-1/2 rounded-full bg-muted" />
              </div>
            ))}
          </div>

          <div className="absolute top-3 right-3 w-56 rounded-lg border-2 border-border bg-card p-3 shadow-block">
            <div className="flex items-center gap-2 border-b-2 border-muted pb-2">
              <span className="flex size-6 items-center justify-center rounded border-2 border-border bg-primary text-primary-foreground">
                <CatMark className="size-4" />
              </span>
              <span className="font-display text-sm font-bold">RVXCat</span>
              <span className="ml-auto rounded bg-accent px-1.5 text-xs font-semibold text-accent-foreground">
                ON
              </span>
            </div>
            <ul className="flex flex-col gap-2 pt-2 text-xs" aria-hidden="true">
              {["Enhancements", "Quick tools", "Appearance"].map((label, i) => (
                <li key={label} className="flex items-center justify-between">
                  <span>{label}</span>
                  <span
                    className={`flex h-4 w-7 items-center rounded-full border-2 border-border px-0.5 ${
                      i === 2 ? "justify-start bg-muted" : "justify-end bg-primary"
                    }`}
                  >
                    <span className="size-2 rounded-full bg-card" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </figure>
  )
}
