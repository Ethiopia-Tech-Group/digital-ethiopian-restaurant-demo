import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AdminNav } from "@/components/admin-nav"
import { MenuManager } from "@/components/menu-manager"

export default function AdminMenuPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-16 bg-primary">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 text-balance">
              Menu Management
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">
              Add, edit, and manage your menu items
            </p>
          </div>
        </div>
      </section>

      {/* Admin Content */}
      <section className="py-8 md:py-12 bg-background">
        <div className="container mx-auto px-4">
          <AdminNav />
          <div className="mt-6 md:mt-8">
            <MenuManager />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
