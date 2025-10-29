"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Award } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function LoyaltySignup() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !email || !phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields to join the rewards program.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Welcome to Enat Rewards!",
      description: "You've been enrolled in our loyalty program. Start earning points today!",
    })

    setName("")
    setEmail("")
    setPhone("")
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardContent className="p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Award className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-3">Join Enat Rewards Today</h2>
          <p className="text-muted-foreground leading-relaxed">
            Sign up now and start earning points with your next order. It's free and takes less than a minute!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="signup-name">Full Name</Label>
            <Input
              id="signup-name"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="signup-email">Email Address</Label>
            <Input
              id="signup-email"
              type="email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="signup-phone">Phone Number</Label>
            <Input
              id="signup-phone"
              type="tel"
              placeholder="+251 91 234 5678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full" size="lg">
            Join Rewards Program
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            By joining, you agree to receive promotional emails and SMS about exclusive offers and rewards.
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
