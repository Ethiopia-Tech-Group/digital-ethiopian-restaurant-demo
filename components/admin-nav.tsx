import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, LayoutDashboard, UtensilsCrossed, Package } from "lucide-react"

export function AdminNav() {
  return (
    <nav className="border-b border-border bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4 md:gap-8">
            <Link href="/admin" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-lg font-bold text-primary-foreground">E</span>
              </div>
              <span className="font-bold text-foreground hidden sm:inline">Enat Admin</span>
            </Link>

            <div className="flex items-center gap-1">
              <Button variant="ghost" asChild size="sm">
                <Link href="/admin" className="text-xs md:text-sm">
                  <LayoutDashboard className="h-4 w-4 mr-1 md:mr-2" />
                  <span className="hidden sm:inline">Dashboard</span>
                  <span className="sm:hidden">Dash</span>
                </Link>
              </Button>
              <Button variant="ghost" asChild size="sm">
                <Link href="/admin/menu" className="text-xs md:text-sm">
                  <UtensilsCrossed className="h-4 w-4 mr-1 md:mr-2" />
                  Menu
                </Link>
              </Button>
              <Button variant="ghost" asChild size="sm">
                <Link href="/admin/orders" className="text-xs md:text-sm">
                  <Package className="h-4 w-4 mr-1 md:mr-2" />
                  Orders
                </Link>
              </Button>
            </div>
          </div>

          <Button variant="outline" asChild size="sm">
            <Link href="/" className="text-xs md:text-sm">
              <Home className="h-4 w-4 mr-1 md:mr-2" />
              <span className="hidden sm:inline">View Site</span>
              <span className="sm:hidden">Site</span>
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  )
}
