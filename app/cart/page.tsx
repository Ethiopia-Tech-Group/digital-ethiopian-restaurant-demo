import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CartContent } from "@/components/cart-content"

export default function CartPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-16 bg-primary">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 text-balance">
              Your Cart
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">
              Review your order and proceed to checkout
            </p>
          </div>
        </div>
      </section>

      {/* Cart Content */}
      <CartContent />

      <Footer />
    </div>
  )
}
