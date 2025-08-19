
import "@workspace/ui/styles/globals.css"
import { Providers } from "@/components/providers"
import localFont from "next/font/local"

const fontSans = localFont({
  src: [
    { path: "../fonts/Alibaba-Light.woff2", weight: "300", style: "normal" },
    { path: "../fonts/Alibaba-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Alibaba-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/Alibaba-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
})

export const metadata = {
  title: "سامانه الکترونیک سفارت افغانستــان در تهران",
  description: "سامانه الکترونیک سفارت افغانستــان در تهران - نوبت دهی آنلاین و خدمات کنسولی",
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body
        className={`${fontSans.variable} font-sans antialiased `}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
