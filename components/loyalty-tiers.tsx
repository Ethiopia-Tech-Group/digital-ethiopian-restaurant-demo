import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

const tiers = [
  {
    name: "Bronze",
    color: "bg-amber-700",
    pointsRequired: 0,
    benefits: [
      "Earn 1 point per 10 ETB",
      "Birthday reward",
      "Early access to new menu items",
      "Member-only promotions",
    ],
  },
  {
    name: "Silver",
    color: "bg-slate-400",
    pointsRequired: 500,
    benefits: [
      "All Bronze benefits",
      "Earn 1.25 points per 10 ETB",
      "5% discount on all orders",
      "Priority reservations",
      "Free coffee with meals",
    ],
    popular: true,
  },
  {
    name: "Gold",
    color: "bg-amber-500",
    pointsRequired: 1500,
    benefits: [
      "All Silver benefits",
      "Earn 1.5 points per 10 ETB",
      "10% discount on all orders",
      "Free delivery",
      "Complimentary appetizer monthly",
      "VIP event invitations",
    ],
  },
]

export function LoyaltyTiers() {
  return (
    <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {tiers.map((tier) => (
        <Card key={tier.name} className={`relative ${tier.popular ? "border-primary border-2" : ""}`}>
          {tier.popular && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
            </div>
          )}
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-12 h-12 rounded-lg ${tier.color} flex items-center justify-center`}>
                <span className="text-2xl font-bold text-white">{tier.name[0]}</span>
              </div>
              <CardTitle className="text-2xl">{tier.name}</CardTitle>
            </div>
            <p className="text-sm text-muted-foreground">
              {tier.pointsRequired === 0 ? "Starting tier" : `${tier.pointsRequired}+ points required`}
            </p>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {tier.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
