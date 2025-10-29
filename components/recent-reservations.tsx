import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users } from "lucide-react"

const reservations = [
  {
    id: 1,
    name: "Amanuel Tadesse",
    time: "7:00 PM",
    guests: 4,
    status: "confirmed",
  },
  {
    id: 2,
    name: "Sara Mekonnen",
    time: "6:30 PM",
    guests: 2,
    status: "confirmed",
  },
  {
    id: 3,
    name: "Daniel Girma",
    time: "8:00 PM",
    guests: 6,
    status: "pending",
  },
  {
    id: 4,
    name: "Meron Bekele",
    time: "7:30 PM",
    guests: 3,
    status: "confirmed",
  },
]

export function RecentReservations() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Today's Reservations</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {reservations.map((reservation) => (
            <div key={reservation.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
              <div className="flex-1">
                <p className="font-semibold text-foreground mb-1">{reservation.name}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {reservation.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {reservation.guests} guests
                  </span>
                </div>
              </div>
              <Badge variant={reservation.status === "confirmed" ? "default" : "secondary"}>{reservation.status}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
