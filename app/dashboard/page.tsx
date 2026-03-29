"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { HelpCenter } from "@/components/help-center"
import { Bike, Truck, Car, Ambulance, TramFront, PackageOpen, Users, LogOut, HelpCircle } from "lucide-react"

const vehicleCategories = [
  {
    id: "bike",
    name: "Bikes",
    icon: Bike,
    minFare: 50,
    description: "Quick rides for short distances",
    color: "bg-blue-500",
  },
  {
    id: "commercial",
    name: "Commercial Vehicles",
    icon: Car,
    minFare: 200,
    description: "For business and commercial use",
    color: "bg-purple-500",
  },
  {
    id: "ambulance",
    name: "Ambulance",
    icon: Ambulance,
    minFare: 500,
    description: "Emergency medical transport",
    color: "bg-red-500",
  },
  {
    id: "truck",
    name: "Truck",
    icon: Truck,
    minFare: 800,
    description: "Heavy cargo transportation",
    color: "bg-orange-500",
  },
  {
    id: "mini-truck",
    name: "Mini Truck",
    icon: PackageOpen,
    minFare: 400,
    description: "Medium cargo transport",
    color: "bg-amber-500",
  },
  {
    id: "auto",
    name: "Auto",
    icon: TramFront,
    minFare: 30,
    description: "Local city rides",
    color: "bg-green-500",
  },
  {
    id: "mass",
    name: "Mass Booking",
    icon: Users,
    minFare: 1500,
    description: "Group transportation services",
    color: "bg-indigo-500",
  },
]

export default function DashboardPage() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const [showHelp, setShowHelp] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  const handleVehicleSelect = (vehicleId: string) => {
    router.push(`/booking?vehicle=${vehicleId}`)
  }

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Car className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-indigo-600">GaadiWala</h1>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome back!</h2>
          <p className="text-muted-foreground">Choose a vehicle to start your booking</p>
        </div>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicleCategories.map((vehicle) => {
            const IconComponent = vehicle.icon
            return (
              <Card
                key={vehicle.id}
                className="hover:shadow-lg transition-shadow cursor-pointer group"
                onClick={() => handleVehicleSelect(vehicle.id)}
              >
                <CardContent className="p-6">
                  <div
                    className={`${vehicle.color} p-4 rounded-xl inline-block mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{vehicle.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{vehicle.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">Starting from</span>
                    <span className="text-lg font-bold text-indigo-600">₹{vehicle.minFare}</span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>

      {/* Floating Help Button */}
      <button
        onClick={() => setShowHelp(true)}
        className="fixed bottom-6 right-6 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition-colors z-20"
        aria-label="Help"
      >
        <HelpCircle className="w-6 h-6" />
      </button>

      {/* Help Modal */}
      <HelpCenter isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </div>
  )
}
