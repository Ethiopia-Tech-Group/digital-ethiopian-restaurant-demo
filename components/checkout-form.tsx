"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { useOrderStore } from "@/lib/order-store"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { CreditCard, MapPin, User, Phone, Mail } from "lucide-react"

export function CheckoutForm() {
  const router = useRouter()
  const { items, getTotalPrice, clearCart } = useOrderStore()
  const [orderType, setOrderType] = useState<"delivery" | "pickup">("delivery")
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash")

  const subtotal = getTotalPrice()
  const deliveryFee = orderType === "delivery" ? 50 : 0
  const tax = Math.round(subtotal * 0.15)
  const total = subtotal + deliveryFee + tax

  useEffect(() => {
    if (items.length === 0) {
      router.push("/cart")
    }
  }, [items, router]) // ✅ runs after render

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Order placed successfully! Thank you for your order.")
    clearCart()
    router.push("/")
  }

  if (items.length === 0) {
    return null // prevent rendering UI while redirecting
  }
  return (
    <section className="py-8 md:py-12 bg-background">
      <div className="container mx-auto px-4">
        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Type */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl">Order Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      type="button"
                      variant={orderType === "delivery" ? "default" : "outline"}
                      onClick={() => setOrderType("delivery")}
                      className="h-auto py-4 flex flex-col gap-2"
                    >
                      <MapPin className="h-6 w-6" />
                      <span>Delivery</span>
                    </Button>
                    <Button
                      type="button"
                      variant={orderType === "pickup" ? "default" : "outline"}
                      onClick={() => setOrderType("pickup")}
                      className="h-auto py-4 flex flex-col gap-2"
                    >
                      <MapPin className="h-6 w-6" />
                      <span>Pickup</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl md:text-2xl">
                    <User className="h-5 w-5 md:h-6 md:w-6" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" required placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" required placeholder="Doe" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input id="email" type="email" required placeholder="john@example.com" className="pl-10" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input id="phone" type="tel" required placeholder="+251 91 234 5678" className="pl-10" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Address */}
              {orderType === "delivery" && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl md:text-2xl">
                      <MapPin className="h-5 w-5 md:h-6 md:w-6" />
                      Delivery Address
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="address">Street Address *</Label>
                      <Input id="address" required placeholder="123 Main Street" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input id="city" required placeholder="Addis Ababa" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subcity">Sub-City *</Label>
                        <Input id="subcity" required placeholder="Bole" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="instructions">Delivery Instructions</Label>
                      <Textarea
                        id="instructions"
                        placeholder="Any special instructions for delivery..."
                        className="min-h-20"
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl md:text-2xl">
                    <CreditCard className="h-5 w-5 md:h-6 md:w-6" />
                    Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      type="button"
                      variant={paymentMethod === "cash" ? "default" : "outline"}
                      onClick={() => setPaymentMethod("cash")}
                      className="h-auto py-4"
                    >
                      Cash on {orderType === "delivery" ? "Delivery" : "Pickup"}
                    </Button>
                    <Button
                      type="button"
                      variant={paymentMethod === "card" ? "default" : "outline"}
                      onClick={() => setPaymentMethod("card")}
                      className="h-auto py-4"
                    >
                      Card Payment
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl md:text-2xl">Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Items */}
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            {item.quantity}x {item.name}
                          </span>
                          <span className="text-foreground font-medium">{item.quantity * item.price} ETB</span>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    {/* Price Breakdown */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm md:text-base">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="text-foreground font-medium">{subtotal} ETB</span>
                      </div>
                      {orderType === "delivery" && (
                        <div className="flex justify-between text-sm md:text-base">
                          <span className="text-muted-foreground">Delivery Fee</span>
                          <span className="text-foreground font-medium">{deliveryFee} ETB</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm md:text-base">
                        <span className="text-muted-foreground">Tax (15%)</span>
                        <span className="text-foreground font-medium">{tax} ETB</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between text-lg md:text-xl font-bold">
                        <span className="text-foreground">Total</span>
                        <span className="text-primary">{total} ETB</span>
                      </div>
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      Place Order
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
