import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CheckoutForm } from "@/components/checkout-form"

export default function CheckoutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-16 bg-primary">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 text-balance">
              Checkout
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">Complete your order details</p>
          </div>
        </div>
      </section>

      {/* Checkout Content */}
      <CheckoutForm />

      <Footer />
    </div>
  )
}
