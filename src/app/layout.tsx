import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import "@/styles/globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "VietArt AI - Tạo hình ảnh bằng AI cho người Việt",
  description: "Khơi dậy sức sáng tạo Việt Nam với AI. Tạo ra những hình ảnh tuyệt đẹp chỉ với vài từ mô tả, được tối ưu đặc biệt cho văn hóa và ngôn ngữ Việt Nam.",
  keywords: ["AI", "tạo hình ảnh", "Việt Nam", "sáng tạo", "DeepSeek", "art generator"],
  authors: [{ name: "VietArt AI Team" }],
  creator: "VietArt AI",
  publisher: "VietArt AI",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://vietart.ai",
    siteName: "VietArt AI",
    title: "VietArt AI - Tạo hình ảnh bằng AI cho người Việt",
    description: "Khơi dậy sức sáng tạo Việt Nam với AI. Tạo ra những hình ảnh tuyệt đẹp chỉ với vài từ mô tả.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VietArt AI - AI Image Generator for Vietnamese",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VietArt AI - Tạo hình ảnh bằng AI cho người Việt",
    description: "Khơi dậy sức sáng tạo Việt Nam với AI. Tạo ra những hình ảnh tuyệt đẹp chỉ với vài từ mô tả.",
    images: ["/images/og-image.jpg"],
    creator: "@vietart_ai",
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
  verification: {
    google: "your-google-verification-code",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}