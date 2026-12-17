import { ArrowUpRight, Plus } from "lucide-react"
import { faqs } from "@/lib/site"

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-4">
      <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
          Frequently asked questions
        </h2>
        <div className="mt-10 flex flex-col gap-4">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-lg border-2 border-border bg-card shadow-block open:bg-card"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  className="size-5 shrink-0 transition-transform group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <div className="flex flex-col items-start gap-3 px-5 pb-5">
                <p className="text-muted-foreground">{item.a}</p>
                {item.link ? (
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border-2 border-border bg-secondary px-3 py-2 text-sm font-bold text-secondary-foreground shadow-block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {item.link.label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
