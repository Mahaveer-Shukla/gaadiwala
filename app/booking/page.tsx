"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { HelpCenter } from "@/components/help-center"
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Package,
  CreditCard,
  User,
  Phone,
  CheckCircle,
  HelpCircle,
} from "lucide-react"
import type { Booking } from "@/types"

const vehicleData: Record<string, { name: string; baseFare: number }> = {
  bike: { name: "Bike", baseFare: 50 },
  commercial: { name: "Commercial Vehicle", baseFare: 200 },
  ambulance: { name: "Ambulance", baseFare: 500 },
  truck: { name: "Truck", baseFare: 800 },
  "mini-truck": { name: "Mini Truck", baseFare: 400 },
  auto: { name: "Auto", baseFare: 30 },
  mass: { name: "Mass Booking", baseFare: 1500 },
}

const driverPool = [
  { name: "Rajesh Kumar", phone: "+91 98765 43210" },
  { name: "Amit Singh", phone: "+91 98765 43211" },
  { name: "Suresh Patel", phone: "+91 98765 43212" },
  { name: "Vijay Sharma", phone: "+91 98765 43213" },
  { name: "Anil Verma", phone: "+91 98765 43214" },
]

export default function BookingPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user } = useAuth()

  const vehicleId = searchParams.get("vehicle") || "bike"
  const vehicleInfo = vehicleData[vehicleId] || vehicleData.bike

  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [quantity, setQuantity] = useState("1")
  const [location, setLocation] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "Net Banking" | "COD">("COD")
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [calculatedFare, setCalculatedFare] = useState(0)
  const [assignedDriver, setAssignedDriver] = useState(driverPool[0])
  const [showHelp, setShowHelp] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  useEffect(() => {
    const qty = Number.parseInt(quantity) || 1
    const fare = vehicleInfo.baseFare * qty
    setCalculatedFare(fare)

    const randomDriver = driverPool[Math.floor(Math.random() * driverPool.length)]
    setAssignedDriver(randomDriver)
  }, [quantity, vehicleInfo.baseFare])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!date || !time || !location) {
      alert("Please fill all required fields")
      return
    }

    const booking: Booking = {
      id: Date.now().toString(),
      userId: user?.email || "",
      vehicleType: vehicleInfo.name,
      date,
      time,
      quantity: Number.parseInt(quantity),
      location,
      fare: calculatedFare,
      paymentMethod,
      driverName: assignedDriver.name,
      driverPhone: assignedDriver.phone,
      status: paymentMethod === "COD" ? "completed" : "pending",
      createdAt: new Date().toISOString(),
    }

    const bookings = JSON.parse(localStorage.getItem("gaadiwala_bookings") || "[]")
    bookings.push(booking)
    localStorage.setItem("gaadiwala_bookings", JSON.stringify(bookings))

    if (paymentMethod === "COD") {
      setShowConfirmation(true)
    } else {
      alert("Booking submitted for admin approval")
      router.push("/dashboard")
    }
  }

  if (!user) return null

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-green-500 p-4 rounded-full">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl text-green-600">Booking Successful!</CardTitle>
            <CardDescription>Your vehicle has been booked successfully</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted p-4 rounded-lg space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Booking ID:</span>
                <span className="font-semibold">{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Vehicle Type:</span>
                <span className="font-semibold">{vehicleInfo.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date & Time:</span>
                <span className="font-semibold">
                  {date} at {time}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Location:</span>
                <span className="font-semibold">{location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Quantity:</span>
                <span className="font-semibold">{quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Fare:</span>
                <span className="font-semibold text-indigo-600 text-lg">₹{calculatedFare}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment Method:</span>
                <span className="font-semibold">{paymentMethod}</span>
              </div>
            </div>

            <div className="border-t pt-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <User className="w-4 h-4" />
                Driver Details
              </h3>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-semibold">{assignedDriver.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="font-semibold">{assignedDriver.phone}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button onClick={() => router.push("/dashboard")} className="flex-1 bg-indigo-600 hover:bg-indigo-700">
                Back to Dashboard
              </Button>
              <Button variant="outline" onClick={() => window.print()} className="flex-1">
                Print Receipt
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => router.back()} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Book {vehicleInfo.name}</CardTitle>
            <CardDescription>Fill in the details to complete your booking</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date" className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Date
                  </Label>
                  <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time" className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Time
                  </Label>
                  <Input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity" className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Quantity
                </Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Pickup Location
                </Label>
                <Input
                  id="location"
                  type="text"
                  placeholder="Enter your location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                />
              </div>

              <div className="bg-indigo-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-medium">Total Fare:</span>
                  <span className="text-2xl font-bold text-indigo-600">₹{calculatedFare}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Base fare: ₹{vehicleInfo.baseFare} × {quantity} vehicle(s)
                </p>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  Payment Method
                </Label>
                <Select value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="COD">Cash on Delivery</SelectItem>
                    <SelectItem value="UPI">UPI</SelectItem>
                    <SelectItem value="Net Banking">Net Banking</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Assigned Driver
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{assignedDriver.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{assignedDriver.phone}</span>
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700" size="lg">
                Confirm Booking
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>

      <button
        onClick={() => setShowHelp(true)}
        className="fixed bottom-6 right-6 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition-colors z-20"
        aria-label="Help"
      >
        <HelpCircle className="w-6 h-6" />
      </button>

      <HelpCenter isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </div>
  )
}
