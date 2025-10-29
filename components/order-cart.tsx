"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Trash2, MapPin, Package } from "lucide-react"
import { useOrderStore } from "@/lib/order-store"
import { useState } from "react"
import Link from "next/link"

export function OrderCart() {
  const { items, removeItem, clearCart, getTotalPrice, getTotalItems } = useOrderStore()
  const [orderType, setOrderType] = useState<"delivery" | "pickup">("delivery")

  const totalItems = getTotalItems()
  const subtotal = getTotalPrice()
  const deliveryFee = orderType === "delivery" ? 50 : 0
  const tax = Math.round(subtotal * 0.15)
  const total = subtotal + deliveryFee + tax

  return (
    <div className="sticky top-24 ">
      <Card className="py-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
            <ShoppingCart className="h-5 w-5" />
            Your Order
            {totalItems > 0 && (
              <Badge variant="secondary" className="ml-auto">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {items.length === 0 ? (
            <div className="text-center py-6 md:py-8">
              <ShoppingCart className="h-10 w-10 md:h-12 md:w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground text-sm md:text-base">Your cart is empty</p>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">Add items from the menu to get started</p>
            </div>
          ) : (
            <>
              {/* Order Type Selection */}
              <div className="mb-6">
                <p className="text-sm font-medium text-foreground mb-3">Order Type</p>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={orderType === "delivery" ? "default" : "outline"}
                    onClick={() => setOrderType("delivery")}
                    className="flex items-center gap-2"
                  >
                    <MapPin className="h-4 w-4" />
                    Delivery
                  </Button>
                  <Button
                    variant={orderType === "pickup" ? "default" : "outline"}
                    onClick={() => setOrderType("pickup")}
                    className="flex items-center gap-2"
                  >
                    <Package className="h-4 w-4" />
                    Pickup
                  </Button>
                </div>
              </div>

              <Separator className="mb-4" />

              {/* Cart Items */}
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-start gap-3">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.quantity} × {item.price} ETB
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground">{item.quantity * item.price} ETB</p>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => removeItem(item.id)}
                        className="h-8 w-8 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="mb-4" />

              {/* Order Summary */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">{subtotal} ETB</span>
                </div>
                {orderType === "delivery" && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery Fee</span>
                    <span className="text-foreground">{deliveryFee} ETB</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (15%)</span>
                  <span className="text-foreground">{tax} ETB</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-foreground">Total</span>
                  <span className="text-primary">{total} ETB</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link href="/cart" className="block">
                  <Button className="w-full" size="lg">
                    View Cart & Checkout
                  </Button>
                </Link>
                <Button variant="outline" className="w-full bg-transparent" onClick={clearCart}>
                  Clear Cart
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
