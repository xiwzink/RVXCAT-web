import type { Metadata, Viewport } from "next"
import { Bricolage_Grotesque, Geist } from "next/font/google"
import { site } from "@/lib/site"
import "./globals.css"

const heading = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin"],
})

const body = Geist({
  variable: "--font-body",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
  },
  twitter: {
    card: "summary",
    site: site.links.xHandle,
    creator: site.links.xHandle,
    title: site.name,
    description: site.description,
  },
}

export const viewport: Viewport = {
  themeColor: "#1f4fff",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} bg-background antialiased`}>
      <body className="min-h-dvh font-sans leading-relaxed">{children}</body>
    </html>
  )
}
