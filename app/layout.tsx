import { Geist_Mono, Inter } from "next/font/google"
import { GeistSerif } from "geist/font/serif/variable"

import "./styles/globals.css"

import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { cn } from "@/lib/utils"
import {
  APP_NAME,
  createMetadata,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_JSON_LD,
} from "@/lib/site"
import type { Metadata, Viewport } from "next"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  ...createMetadata({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: "/",
    imageLabel: "Full-stack developer",
  }),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${APP_NAME}`,
  },
  icons: {
    icon: [
      {
        url: "/images/profile.png",
        sizes: "32x32",
      },
      {
        url: "/images/profile-dark.png",
        sizes: "any",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/profile-light.png",
        sizes: "any",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: {
      url: "/images/profile.png",
      type: "image/png",
      sizes: "180x180",
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable,
        GeistSerif.variable,
        "selection:bg-primary selection:text-primary-foreground"
      )}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SITE_JSON_LD).replace(/</g, "\\u003c"),
          }}
        />
        <Analytics />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
