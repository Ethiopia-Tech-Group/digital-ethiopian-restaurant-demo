import { AdminNav } from "@/components/admin-nav"
import { DashboardStats } from "@/components/dashboard-stats"
import { RecentOrders } from "@/components/recent-orders"
import { RecentReservations } from "@/components/recent-reservations"
import { RevenueChart } from "@/components/revenue-chart"

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-muted/30">
      <AdminNav />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening with your restaurant today.</p>
        </div>

        {/* Stats Overview */}
        <DashboardStats />

        {/* Charts and Tables */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <RevenueChart />
          <RecentReservations />
        </div>

        {/* Recent Orders */}
        <RecentOrders />
      </main>
    </div>
  )
}
