import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"

const googleSans = Inter({
  subsets: ["latin"],
  variable: "--font-google-sans",
  display: "swap",
})

import "./globals.css"

export const metadata: Metadata = {
  title: "FloatChat - AI-Powered Ocean Data Discovery",
  description: "Explore Argo float data through conversational AI interface with interactive 3D ocean visualization",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={googleSans.variable}>
      <body className={`${googleSans.className} antialiased`}>{children}</body>
    </html>
  )
}
