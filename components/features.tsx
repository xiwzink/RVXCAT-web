import { Globe, Code2, Feather, Users } from "lucide-react"
import { features } from "@/lib/site"

const icons = [Globe, Code2, Feather, Users]

export function Features() {
  return (
    <section id="features" className="scroll-mt-4 border-b-2 border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
          Built to stay out of your way
        </h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {features.map((feature, i) => {
            const Icon = icons[i]
            return (
              <li
                key={feature.title}
                className="flex flex-col gap-3 rounded-lg border-2 border-border bg-card p-6 shadow-block"
              >
                <span className="flex size-11 items-center justify-center rounded-md border-2 border-border bg-accent text-accent-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.body}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
