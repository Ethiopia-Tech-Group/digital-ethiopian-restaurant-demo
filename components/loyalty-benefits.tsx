import { Card, CardContent } from "@/components/ui/card"
import { Gift, Percent, Calendar, Crown, Truck, Coffee } from "lucide-react"

const benefits = [
  {
    icon: Gift,
    title: "Birthday Rewards",
    description: "Get a special gift on your birthday - free dessert or appetizer of your choice",
  },
  {
    icon: Percent,
    title: "Exclusive Discounts",
    description: "Member-only discounts up to 10% off on all orders and special promotions",
  },
  {
    icon: Calendar,
    title: "Priority Reservations",
    description: "Book tables during peak hours and get priority seating for special occasions",
  },
  {
    icon: Crown,
    title: "VIP Events",
    description: "Exclusive invitations to tasting events, cooking classes, and cultural celebrations",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Gold members enjoy complimentary delivery on all orders, no minimum required",
  },
  {
    icon: Coffee,
    title: "Complimentary Items",
    description: "Free Ethiopian coffee with meals and monthly complimentary appetizers for Gold members",
  },
]

export function LoyaltyBenefits() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {benefits.map((benefit) => (
        <Card key={benefit.title}>
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <benefit.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">{benefit.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
