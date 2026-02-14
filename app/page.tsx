"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { AskMe } from "@/components/ask-me"
import { GuidePage } from "@/components/exercises/guide-page"

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:mr-72">
        <Header onMenuClick={() => setSidebarOpen(true)} showMenuButton={true} />

        <main className="container mx-auto px-4 py-8 pb-32">
          <GuidePage />
        </main>
      </div>

      <AskMe />
    </div>
  )
}
