"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Package, Clock, Eye } from "lucide-react"
import { useState } from "react"

interface Order {
  id: string
  customer: string
  items: { name: string; quantity: number; price: number }[]
  total: number
  status: "pending" | "preparing" | "ready" | "delivered" | "cancelled"
  type: "delivery" | "pickup"
  time: string
  phone: string
  address?: string
}

const initialOrders: Order[] = [
  {
    id: "ORD-001",
    customer: "Abebe Kebede",
    items: [
      { name: "Doro Wat", quantity: 2, price: 350 },
      { name: "Injera", quantity: 3, price: 50 },
    ],
    total: 850,
    status: "pending",
    type: "delivery",
    time: "2:30 PM",
    phone: "+251 91 234 5678",
    address: "Bole, Addis Ababa",
  },
  {
    id: "ORD-002",
    customer: "Tigist Alemu",
    items: [
      { name: "Kitfo", quantity: 1, price: 400 },
      { name: "Ethiopian Coffee", quantity: 2, price: 80 },
    ],
    total: 560,
    status: "preparing",
    type: "pickup",
    time: "3:00 PM",
    phone: "+251 91 345 6789",
  },
  {
    id: "ORD-003",
    customer: "Dawit Tesfaye",
    items: [{ name: "Beyaynetu", quantity: 1, price: 280 }],
    total: 280,
    status: "ready",
    type: "pickup",
    time: "2:15 PM",
    phone: "+251 91 456 7890",
  },
]

export function OrdersManager() {
  const [orders, setOrders] = useState<Order[]>(initialOrders)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [filter, setFilter] = useState<"all" | "pending" | "preparing" | "ready" | "delivered" | "cancelled">("all")

  const updateOrderStatus = (
    orderId: string,
    status: "pending" | "preparing" | "ready" | "delivered" | "cancelled",
  ) => {
    setOrders(orders.map((order) => (order.id === orderId ? { ...order, status } : order)))
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status })
    }
  }

  const filteredOrders = filter === "all" ? orders : orders.filter((order) => order.status === filter)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
      case "preparing":
        return "bg-blue-500/10 text-blue-700 dark:text-blue-400"
      case "ready":
        return "bg-green-500/10 text-green-700 dark:text-green-400"
      case "delivered":
        return "bg-gray-500/10 text-gray-700 dark:text-gray-400"
      case "cancelled":
        return "bg-red-500/10 text-red-700 dark:text-red-400"
      default:
        return ""
    }
  }

  return (
    <div className="space-y-6">
      {/* Filter Buttons */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              onClick={() => setFilter("all")}
              size="sm"
              className="text-xs md:text-sm"
            >
              All Orders
            </Button>
            <Button
              variant={filter === "pending" ? "default" : "outline"}
              onClick={() => setFilter("pending")}
              size="sm"
              className="text-xs md:text-sm"
            >
              Pending
            </Button>
            <Button
              variant={filter === "preparing" ? "default" : "outline"}
              onClick={() => setFilter("preparing")}
              size="sm"
              className="text-xs md:text-sm"
            >
              Preparing
            </Button>
            <Button
              variant={filter === "ready" ? "default" : "outline"}
              onClick={() => setFilter("ready")}
              size="sm"
              className="text-xs md:text-sm"
            >
              Ready
            </Button>
            <Button
              variant={filter === "delivered" ? "default" : "outline"}
              onClick={() => setFilter("delivered")}
              size="sm"
              className="text-xs md:text-sm"
            >
              Delivered
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Orders List */}
        <div className="lg:col-span-2 space-y-4">
          {filteredOrders.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">No orders found</p>
              </CardContent>
            </Card>
          ) : (
            filteredOrders.map((order) => (
              <Card key={order.id} className={selectedOrder?.id === order.id ? "ring-2 ring-primary" : ""}>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <CardTitle className="text-lg md:text-xl">{order.id}</CardTitle>
                      <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                      <Badge variant="outline" className="text-xs">
                        {order.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {order.time}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="font-medium text-foreground">{order.customer}</p>
                    <p className="text-sm text-muted-foreground">{order.phone}</p>
                    {order.address && <p className="text-sm text-muted-foreground">{order.address}</p>}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {item.quantity}x {item.name}
                        </span>
                        <span className="text-foreground font-medium">{item.quantity * item.price} ETB</span>
                      </div>
                    ))}
                    <Separator />
                    <div className="flex justify-between font-bold">
                      <span className="text-foreground">Total</span>
                      <span className="text-primary">{order.total} ETB</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <Button size="sm" variant="outline" onClick={() => setSelectedOrder(order)} className="text-xs">
                      <Eye className="mr-1 h-3 w-3" />
                      View
                    </Button>
                    {order.status === "pending" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateOrderStatus(order.id, "preparing")}
                        className="text-xs"
                      >
                        Start Preparing
                      </Button>
                    )}
                    {order.status === "preparing" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateOrderStatus(order.id, "ready")}
                        className="text-xs"
                      >
                        Mark Ready
                      </Button>
                    )}
                    {order.status === "ready" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateOrderStatus(order.id, "delivered")}
                        className="text-xs"
                      >
                        Mark Delivered
                      </Button>
                    )}
                    {(order.status === "pending" || order.status === "preparing") && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateOrderStatus(order.id, "cancelled")}
                        className="text-xs text-destructive hover:text-destructive"
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Order Details Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            {selectedOrder ? (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl">Order Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Order ID</p>
                    <p className="font-semibold text-foreground">{selectedOrder.id}</p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Customer</p>
                    <p className="font-medium text-foreground">{selectedOrder.customer}</p>
                    <p className="text-sm text-muted-foreground">{selectedOrder.phone}</p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Order Type</p>
                    <Badge variant="outline">{selectedOrder.type}</Badge>
                  </div>
                  {selectedOrder.address && (
                    <>
                      <Separator />
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Delivery Address</p>
                        <p className="text-sm text-foreground">{selectedOrder.address}</p>
                      </div>
                    </>
                  )}
                  <Separator />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Status</p>
                    <Badge className={getStatusColor(selectedOrder.status)}>{selectedOrder.status}</Badge>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Items</p>
                    <div className="space-y-2">
                      {selectedOrder.items.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span className="text-foreground">
                            {item.quantity}x {item.name}
                          </span>
                          <span className="font-medium">{item.quantity * item.price} ETB</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-foreground">Total</span>
                    <span className="text-primary">{selectedOrder.total} ETB</span>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="text-center py-12">
                  <Package className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">Select an order to view details</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
