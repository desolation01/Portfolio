import "./globals.css"
import { Inter } from "next/font/google"
import generateMetadata from "./metadata"

const inter = Inter({ subsets: ["latin"] })

export const metadata = generateMetadata()

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={inter.className}>{children}
          <script dangerouslySetInnerHTML={{ __html: 'document.addEventListener("contextmenu",e=>e.preventDefault())' }} />
        </body>
    </html>
  )
}
