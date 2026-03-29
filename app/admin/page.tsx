"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { HelpCenter } from "@/components/help-center"
import { LogOut, CheckCircle, XCircle, Clock, TrendingUp, Users, Car, HelpCircle } from "lucide-react"
import type { Booking } from "@/types"

export default function AdminPage() {
  const router = useRouter()
  const { isAdmin, logout } = useAuth()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [showHelp, setShowHelp] = useState(false)
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    accepted: 0,
    completed: 0,
  })

  useEffect(() => {
    if (!isAdmin) {
      router.push("/login")
      return
    }

    loadBookings()
  }, [isAdmin, router])

  const loadBookings = () => {
    const allBookings = JSON.parse(localStorage.getItem("gaadiwala_bookings") || "[]")
    setBookings(allBookings)

    // Calculate stats
    const stats = {
      total: allBookings.length,
      pending: allBookings.filter((b: Booking) => b.status === "pending").length,
      accepted: allBookings.filter((b: Booking) => b.status === "accepted").length,
      completed: allBookings.filter((b: Booking) => b.status === "completed").length,
    }
    setStats(stats)
  }

  const handleAccept = (bookingId: string) => {
    const allBookings = JSON.parse(localStorage.getItem("gaadiwala_bookings") || "[]")
    const updatedBookings = allBookings.map((b: Booking) =>
      b.id === bookingId ? { ...b, status: "accepted" as const } : b,
    )
    localStorage.setItem("gaadiwala_bookings", JSON.stringify(updatedBookings))
    loadBookings()
  }

  const handleReject = (bookingId: string) => {
    const allBookings = JSON.parse(localStorage.getItem("gaadiwala_bookings") || "[]")
    const updatedBookings = allBookings.map((b: Booking) =>
      b.id === bookingId ? { ...b, status: "rejected" as const } : b,
    )
    localStorage.setItem("gaadiwala_bookings", JSON.stringify(updatedBookings))
    loadBookings()
  }

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending: "secondary",
      accepted: "default",
      rejected: "destructive",
      completed: "outline",
    }
    return (
      <Badge variant={variants[status] || "default"} className="capitalize">
        {status}
      </Badge>
    )
  }

  if (!isAdmin) return null

  const pendingBookings = bookings.filter((b) => b.status === "pending")
  const previousBookings = bookings.filter((b) => b.status !== "pending")

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 p-2 rounded-lg">
              <Car className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
              <p className="text-sm text-muted-foreground">GaadiWala Management</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Bookings</p>
                  <p className="text-3xl font-bold">{stats.total}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-3xl font-bold">{stats.pending}</p>
                </div>
                <Clock className="w-8 h-8 text-amber-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Accepted</p>
                  <p className="text-3xl font-bold">{stats.accepted}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                  <p className="text-3xl font-bold">{stats.completed}</p>
                </div>
                <Users className="w-8 h-8 text-indigo-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="pending" className="space-y-4">
          <TabsList>
            <TabsTrigger value="pending">
              Pending
              {stats.pending > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {stats.pending}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="all">All Bookings</TabsTrigger>
            <TabsTrigger value="previous">Previous Bookings</TabsTrigger>
          </TabsList>

          {/* Pending Tab */}
          <TabsContent value="pending" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Pending Approvals</CardTitle>
                <CardDescription>Review and manage pending booking requests</CardDescription>
              </CardHeader>
              <CardContent>
                {pendingBookings.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No pending bookings</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pendingBookings.map((booking) => (
                      <Card key={booking.id} className="border-2">
                        <CardContent className="pt-6">
                          <div className="flex flex-col md:flex-row justify-between gap-4">
                            <div className="space-y-2 flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold text-lg">{booking.vehicleType}</h3>
                                {getStatusBadge(booking.status)}
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                <div>
                                  <span className="text-muted-foreground">User: </span>
                                  <span className="font-medium">{booking.userId}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Date: </span>
                                  <span className="font-medium">{booking.date}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Time: </span>
                                  <span className="font-medium">{booking.time}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Location: </span>
                                  <span className="font-medium">{booking.location}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Quantity: </span>
                                  <span className="font-medium">{booking.quantity}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Fare: </span>
                                  <span className="font-medium text-indigo-600">₹{booking.fare}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Payment: </span>
                                  <span className="font-medium">{booking.paymentMethod}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Driver: </span>
                                  <span className="font-medium">{booking.driverName}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex md:flex-col gap-2">
                              <Button
                                onClick={() => handleAccept(booking.id)}
                                className="bg-green-600 hover:bg-green-700 gap-2"
                              >
                                <CheckCircle className="w-4 h-4" />
                                Accept
                              </Button>
                              <Button onClick={() => handleReject(booking.id)} variant="destructive" className="gap-2">
                                <XCircle className="w-4 h-4" />
                                Reject
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* All Bookings Tab */}
          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>All Bookings</CardTitle>
                <CardDescription>Complete list of all bookings</CardDescription>
              </CardHeader>
              <CardContent>
                {bookings.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No bookings yet</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <Card key={booking.id}>
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2 flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold">{booking.vehicleType}</h3>
                                {getStatusBadge(booking.status)}
                              </div>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                                <div>
                                  <span className="text-muted-foreground">User: </span>
                                  <span className="font-medium">{booking.userId}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Date: </span>
                                  <span className="font-medium">{booking.date}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Time: </span>
                                  <span className="font-medium">{booking.time}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Fare: </span>
                                  <span className="font-medium text-indigo-600">₹{booking.fare}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Previous Bookings Tab */}
          <TabsContent value="previous" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Previous Bookings</CardTitle>
                <CardDescription>History of accepted, rejected, and completed bookings</CardDescription>
              </CardHeader>
              <CardContent>
                {previousBookings.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No previous bookings</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {previousBookings.map((booking) => (
                      <Card key={booking.id}>
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2 flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold">{booking.vehicleType}</h3>
                                {getStatusBadge(booking.status)}
                              </div>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                                <div>
                                  <span className="text-muted-foreground">User: </span>
                                  <span className="font-medium">{booking.userId}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Date: </span>
                                  <span className="font-medium">{booking.date}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Quantity: </span>
                                  <span className="font-medium">{booking.quantity}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Fare: </span>
                                  <span className="font-medium text-indigo-600">₹{booking.fare}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <button
        onClick={() => setShowHelp(true)}
        className="fixed bottom-6 right-6 bg-slate-900 text-white p-4 rounded-full shadow-lg hover:bg-slate-800 transition-colors z-20"
        aria-label="Help"
      >
        <HelpCircle className="w-6 h-6" />
      </button>

      <HelpCenter isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </div>
  )
}
