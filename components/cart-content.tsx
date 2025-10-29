"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight } from "lucide-react"
import { useOrderStore } from "@/lib/order-store"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"

export function CartContent() {
  const { items, removeItem, clearCart, getTotalPrice, getTotalItems, addItem } = useOrderStore()
  const [orderType, setOrderType] = useState<"delivery" | "pickup">("delivery")

  const totalItems = getTotalItems()
  const subtotal = getTotalPrice()
  const deliveryFee = orderType === "delivery" ? 50 : 0
  const tax = Math.round(subtotal * 0.15)
  const total = subtotal + deliveryFee + tax

  const decreaseQuantity = (item: any) => {
    removeItem(item.id)
  }

  const increaseQuantity = (item: any) => {
    addItem(item)
  }

  return (
    <section className="py-8 md:py-12 bg-background">
      <div className="container mx-auto px-4">
        {items.length === 0 ? (
          <Card className="max-w-2xl mx-auto">
            <CardContent className="text-center py-12 md:py-16">
              <ShoppingCart className="h-16 w-16 md:h-20 md:w-20 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6">Add items from the menu to get started</p>
              <Link href="/order">
                <Button size="lg">Browse Menu</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl md:text-2xl">
                    <ShoppingCart className="h-5 w-5 md:h-6 md:w-6" />
                    Cart Items
                    <Badge variant="secondary" className="ml-auto">
                      {totalItems} {totalItems === 1 ? "item" : "items"}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4 rounded-lg border border-border">
                      {item.image && (
                        <div className="relative w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-lg overflow-hidden">
                          <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground text-base md:text-lg mb-1 truncate">
                          {item.name}
                        </h3>
                        {item.description && (
                          <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{item.description}</p>
                        )}
                        <p className="text-primary font-bold text-lg md:text-xl">{item.price} ETB</p>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => {
                            for (let i = 0; i < item.quantity; i++) {
                              removeItem(item.id)
                            }
                          }}
                          className="h-8 w-8 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        <div className="flex items-center gap-2">
                          <Button
                            size="icon"
                            variant="outline"
                            onClick={() => decreaseQuantity(item)}
                            className="h-8 w-8"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="font-semibold text-foreground w-8 text-center">{item.quantity}</span>
                          <Button
                            size="icon"
                            variant="outline"
                            onClick={() => increaseQuantity(item)}
                            className="h-8 w-8"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="pt-4">
                    <Button variant="outline" className="w-full bg-transparent" onClick={clearCart}>
                      Clear Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl md:text-2xl">Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Order Type Selection */}
                    <div>
                      <p className="text-sm font-medium text-foreground mb-3">Order Type</p>
                      <div className="grid grid-cols-2 gap-3">
                        <Button
                          variant={orderType === "delivery" ? "default" : "outline"}
                          onClick={() => setOrderType("delivery")}
                          className="text-sm md:text-base"
                        >
                          Delivery
                        </Button>
                        <Button
                          variant={orderType === "pickup" ? "default" : "outline"}
                          onClick={() => setOrderType("pickup")}
                          className="text-sm md:text-base"
                        >
                          Pickup
                        </Button>
                      </div>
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

                    <Link href="/checkout" className="block">
                      <Button className="w-full" size="lg">
                        Proceed to Checkout
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
