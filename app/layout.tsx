import type { Metadata } from "next"
import { Outfit, Inter, Bebas_Neue, Dancing_Script } from "next/font/google"
import "./globals.css"

// ─── Display Font: Outfit ─────────────────────────────────────────────────────
// Bold, geometric, energetic display font for headlines and titles.
const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700", "800"],
})

// ─── Logo Font: Bebas Neue ────────────────────────────────────────────────────
// Condensed bold all-caps geometric — matches GRACIO logo letterform.
const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bebas",
  weight: ["400"],
})

// ─── Tagline Font: Dancing Script ────────────────────────────────────────────
// Elegant cursive script — matches "Burger Specialist" in logo.
const dancingScript = Dancing_Script({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dancing",
  weight: ["600", "700"],
})

// ─── Body Font: Inter ─────────────────────────────────────────────────────────
// Clean, high-legibility font for UI, body text, prices, and buttons.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Gracio",
  description: "Gracio Burger Specialist — Premium Burgers & Fast Food",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} ${bebasNeue.variable} ${dancingScript.variable}`}>
      <body>{children}</body>
    </html>
  )
}
