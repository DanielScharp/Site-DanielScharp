import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Daniel Scharp — Desenvolvedor Web .NET & React",
  description: "Transformando ideias em soluções web modernas.",
  generator: "v0.app",
  alternates: {
    canonical: "https://danielscharp.com.br/",
  },
  openGraph: {
    siteName: "Daniel Scharp",
    title: "Desenvolvedor Web .NET & React | Daniel Scharp",
    description: "Transformando ideias em soluções web modernas.",
    type: "website",
    url: "https://danielscharp.com.br/",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Desenvolvedor Web .NET & React | Daniel Scharp",
    description: "Transformando ideias em soluções web modernas.",
    site: "@danielscharp",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} antialiased`}>
      <body className="font-sans bg-neutral-50 text-neutral-900 overflow-x-hidden">{children}</body>
    </html>
  )
}
