import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { LoyaltyTiers } from "@/components/loyalty-tiers"
import { LoyaltyBenefits } from "@/components/loyalty-benefits"
import { LoyaltySignup } from "@/components/loyalty-signup"
import { Award, Gift, Star } from "lucide-react"

export default function LoyaltyPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-16 bg-gradient-to-br from-primary to-primary/80">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground mb-6">
              <Award className="h-5 w-5" />
              <span className="font-semibold">Enat Rewards Program</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 text-balance">
              Earn Rewards with Every Visit
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed mb-8">
              Join our loyalty program and unlock exclusive discounts, free dishes, and special perks
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="flex items-center gap-2 text-primary-foreground">
                <Star className="h-5 w-5 fill-accent text-accent" />
                <span className="font-semibold">Earn 1 point per 10 ETB spent</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground">
                <Gift className="h-5 w-5 text-accent" />
                <span className="font-semibold">Redeem for rewards</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple, transparent, and rewarding - start earning points today
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Sign Up Free</h3>
              <p className="text-muted-foreground leading-relaxed">
                Create your account and start earning points immediately with your first order
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Earn Points</h3>
              <p className="text-muted-foreground leading-relaxed">
                Get 1 point for every 10 ETB you spend on orders and reservations
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Redeem Rewards</h3>
              <p className="text-muted-foreground leading-relaxed">
                Use your points for discounts, free dishes, and exclusive member benefits
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Membership Tiers</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Level up your membership and unlock better rewards
            </p>
          </div>
          <LoyaltyTiers />
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Member Benefits</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Exclusive perks for our loyal customers</p>
          </div>
          <LoyaltyBenefits />
        </div>
      </section>

      {/* Sign Up CTA */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <LoyaltySignup />
        </div>
      </section>

      <Footer />
    </div>
  )
}
