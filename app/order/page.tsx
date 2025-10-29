import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { OrderMenu } from "@/components/order-menu"
import { OrderCart } from "@/components/order-cart"

export default function OrderPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-16 bg-primary">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-4 text-balance">Order Online</h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Choose your favorite dishes and get them delivered or ready for pickup
            </p>
          </div>
        </div>
      </section>

      {/* Order Content */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <OrderMenu />
            </div>
            <div className="lg:col-span-1">
              <OrderCart />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
