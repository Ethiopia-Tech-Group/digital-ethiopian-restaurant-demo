import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Utensils, Clock, Award, QrCode, Smartphone } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-16">
        <div className="relative h-[600px] overflow-hidden">
          <img src="/vibrant-ethiopian-dishes-injera-tibs-kitfo-on-trad.jpg" alt="Ethiopian dishes" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl">
                <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 text-balance">
                  Experience Authentic Ethiopian Dining — Digitally
                </h1>
                <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
                  Traditional flavors meet modern convenience. Order online, reserve your table, and earn rewards with
                  every visit.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Link href="/order">Order Online</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-primary-foreground/10 text-primary-foreground border-primary-foreground/20 hover:bg-primary-foreground/20"
                  >
                    <Link href="/reservations">Reserve a Table</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">About Enat Kitchen</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Enat Kitchen brings you the authentic taste of Ethiopia with a modern twist. Our name &apos; Enat&apos;  means
                &apos; mother&apos;   in Amharic, representing the warmth and care we put into every dish.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Powered by Ethiopia Tech Group, we&apos; re pioneering the digital transformation of Ethiopian restaurants,
                offering seamless online ordering, smart reservations, and personalized loyalty rewards.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Utensils className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Authentic Recipes</h3>
                    <p className="text-sm text-muted-foreground">Traditional Ethiopian flavors</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Smartphone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Digital First</h3>
                    <p className="text-sm text-muted-foreground">Modern ordering system</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <img src="/warm-ethiopian-restaurant-interior-with-traditiona.jpg" alt="Restaurant interior" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Today's Specials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Today&apos; s Specials</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our chef&apos; s carefully curated selection of authentic Ethiopian dishes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow pt-0">
              <div className="relative h-64">
                <img src="/doro-wat-ethiopian-chicken-stew-with-hard-boiled-e.jpg" alt="Doro Wat" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">Doro Wat</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                 chicken stew slow-cooked with berbere spices and served with hard-boiled eggs
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">450 ETB</span>
                  <Button asChild size="sm">
                    <Link href="/order">Order Now</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow pt-0">
              <div className="relative h-64">
                <img src="/kitfo-ethiopian-minced-raw-beef-with-mitmita-spice.jpg" alt="Kitfo" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">Kitfo</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Minced raw beef marinated in mitmita and spiced butter, served with ayib cheese
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">380 ETB</span>
                  <Button asChild size="sm">
                    <Link href="/order">Order Now</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow pt-0">
              <div className="relative h-64">
                <img src="/beyaynetu-ethiopian-vegetarian-platter-with-variou.jpg" alt="Beyaynetu" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">Beyaynetu</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Vegetarian platter featuring a variety of lentils, vegetables, and traditional sides
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">320 ETB</span>
                  <Button asChild size="sm">
                    <Link href="/order">Order Now</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Digital Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Modern Dining Experience</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Technology-powered features that make your dining experience seamless
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <QrCode className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">QR Code Menu</h3>
              <p className="text-muted-foreground leading-relaxed">
                Scan and browse our full menu contactlessly from your table
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Smart Reservations</h3>
              <p className="text-muted-foreground leading-relaxed">
                Book your table online with instant confirmation and reminders
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Loyalty Rewards</h3>
              <p className="text-muted-foreground leading-relaxed">
                Earn points with every order and unlock exclusive discounts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">What Our Customers Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Real experiences from our valued guests</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-4 leading-relaxed">
                &apos; The online ordering system is so convenient! The food arrived hot and fresh. Best Ethiopian food in
                  Addis!&apos; 
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-semibold text-primary">AM</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Amanuel Tadesse</p>
                    <p className="text-sm text-muted-foreground">Regular Customer</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-4 leading-relaxed">
                &apos; Love the loyalty program! I&apos; ve earned so many points. The QR menu is also very helpful and modern.&apos; 
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-semibold text-primary">SM</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Sara Mekonnen</p>
                    <p className="text-sm text-muted-foreground">Loyalty Member</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-4 leading-relaxed">
                &apos; Authentic taste with modern service. The reservation system made it easy to book for my family
                  gathering.&apos; 
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-semibold text-primary">DG</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Daniel Girma</p>
                    <p className="text-sm text-muted-foreground">Family Diner</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
