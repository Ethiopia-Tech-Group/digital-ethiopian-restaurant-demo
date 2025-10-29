import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const orders = [
  {
    id: "#ORD-1234",
    customer: "Amanuel Tadesse",
    items: "Doro Wat, Beyaynetu",
    total: "770 ETB",
    status: "delivered",
    time: "2:45 PM",
  },
  {
    id: "#ORD-1235",
    customer: "Sara Mekonnen",
    items: "Kitfo, Ethiopian Coffee",
    total: "460 ETB",
    status: "preparing",
    time: "3:12 PM",
  },
  {
    id: "#ORD-1236",
    customer: "Daniel Girma",
    items: "Tibs, Shiro Wat, Tej",
    total: "850 ETB",
    status: "ready",
    time: "3:28 PM",
  },
  {
    id: "#ORD-1237",
    customer: "Meron Bekele",
    items: "Beyaynetu, Fresh Juice",
    total: "420 ETB",
    status: "pending",
    time: "3:35 PM",
  },
  {
    id: "#ORD-1238",
    customer: "Yonas Haile",
    items: "Zilzil Tibs, Misir Wat",
    total: "720 ETB",
    status: "preparing",
    time: "3:42 PM",
  },
]

const statusColors = {
  pending: "secondary",
  preparing: "default",
  ready: "default",
  delivered: "secondary",
} as const

export function RecentOrders() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell className="max-w-[200px] truncate">{order.items}</TableCell>
                <TableCell className="font-semibold">{order.total}</TableCell>
                <TableCell>
                  <Badge variant={statusColors[order.status as keyof typeof statusColors]}>{order.status}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{order.time}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
