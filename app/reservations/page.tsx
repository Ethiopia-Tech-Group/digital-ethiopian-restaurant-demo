import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ReservationForm } from "@/components/reservation-form"
import { Clock, Users, Calendar } from "lucide-react"

export default function ReservationsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-16 bg-primary">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-4 text-balance">
              Reserve Your Table
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Book your dining experience at Enat Kitchen with instant confirmation
            </p>
          </div>
        </div>
      </section>

      {/* Reservation Content */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Reservation Form */}
            <div>
              <ReservationForm />
            </div>

            {/* Information Sidebar */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Reservation Information</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  We're excited to host you at Enat Kitchen. Please fill out the reservation form and we'll confirm your
                  booking within minutes.
                </p>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Flexible Booking</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Choose your preferred date and time. We accommodate reservations up to 30 days in advance.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Group Dining</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Perfect for families and groups. We can accommodate parties of up to 12 guests.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Operating Hours</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Monday - Sunday: 11:00 AM - 10:00 PM
                      <br />
                      Last seating at 9:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="p-6 rounded-lg bg-muted/30 border border-border">
                <h3 className="font-semibold text-foreground mb-3">Need Help?</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  For special requests or large group bookings, please contact us directly.
                </p>
                <div className="space-y-2 text-sm">
                  <p className="text-foreground">
                    <span className="font-medium">Phone:</span> +251 11 123 4567
                  </p>
                  <p className="text-foreground">
                    <span className="font-medium">Email:</span> reservations@enatkitchen.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
