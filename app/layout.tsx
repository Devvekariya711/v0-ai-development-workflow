import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
})

export const metadata: Metadata = {
  title: "Dev Playbook | From Idea to Live App in 8 Phases",
  description:
    "The exact prompt stack system for AI-assisted development — from PRD to deployment in 8 sequential phases. Stop guessing, start shipping.",
  generator: "v0.app",
  keywords: [
    "AI development workflow",
    "prompt engineering",
    "dev playbook",
    "software development strategy",
    "PRD to deployment",
    "v0 workflow",
  ],
  authors: [{ name: "DevVekariya", url: "https://github.com/Devvekariya711" }],
  openGraph: {
    title: "Dev Playbook | From Idea to Live App in 8 Phases",
    description:
      "The exact prompt stack system for AI-assisted development — from PRD to deployment in 8 sequential phases.",
    type: "website",
    locale: "en_US",
    siteName: "Dev Playbook",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dev Playbook | From Idea to Live App in 8 Phases",
    description:
      "The exact prompt stack system for AI-assisted development — from PRD to deployment in 8 sequential phases.",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#1a1b26",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
