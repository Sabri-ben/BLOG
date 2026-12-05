import { type ReactNode } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import "./globals.css"

type LayoutProps = {
  children: ReactNode
}

export default function Layout(props: LayoutProps) {
  return (
    <html lang="fr">
      <body className="bg-white text-black dark:bg-gray-900 dark:text-white min-h-screen flex flex-col">

        <Navbar />

        <main className="flex-1">
          {props.children}
        </main>

        <Footer />

      </body>
    </html>
  )
}
