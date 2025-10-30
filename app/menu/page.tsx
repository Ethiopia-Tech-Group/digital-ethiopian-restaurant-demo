"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MenuGrid } from "@/components/menu-grid"
import { MenuCategories } from "@/components/menu-categories"

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all")

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-16 bg-primary">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 text-balance">
              Our Digital Menu
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Explore our authentic Ethiopian dishes, from traditional favorites to modern interpretations
            </p>
          </div>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <MenuCategories activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
          <MenuGrid activeCategory={activeCategory} />
        </div>
      </section>

      <Footer />
    </div>
  )
}
