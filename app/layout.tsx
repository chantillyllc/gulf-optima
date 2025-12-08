import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "@/styles/globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Gulf Optima Ltd - Professional Management & Consulting Services",
  description:
    "Gulf Optima Ltd is a leading professional management and consulting company registered in Mauritius with over 10 years of global business management experience. We provide comprehensive company formation, business expansion, compliance, and consulting services across multiple industries.",
  keywords: [
    "Gulf Optima",
    "business consulting",
    "company formation",
    "Mauritius company registration",
    "international business expansion",
    "compliance services",
    "corporate governance",
    "management consulting",
    "professional services",
    "business solutions",
  ],
  authors: [{ name: "Gulf Optima Ltd" }],
  creator: "Gulf Optima Ltd",
  publisher: "Gulf Optima Ltd",
  metadataBase: new URL("https://gulfoptima.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://gulfoptima.com",
    title: "Gulf Optima Ltd - Professional Management & Consulting Services",
    description:
      "Leading professional management and consulting company with over 10 years of global experience. Specializing in company formation, business expansion, and compliance services.",
    siteName: "Gulf Optima Ltd",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Gulf Optima Ltd Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gulf Optima Ltd - Professional Management & Consulting Services",
    description: "Leading professional management and consulting company with over 10 years of global experience.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.png", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="overflow-x-hidden scroll-smooth" >
      <body className={`font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
