"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HelpCircle, X, Phone, Mail, MessageCircle } from "lucide-react"

interface HelpCenterProps {
  isOpen: boolean
  onClose: () => void
}

export function HelpCenter({ isOpen, onClose }: HelpCenterProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <CardHeader className="sticky top-0 bg-white z-10 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <HelpCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">Help Center</CardTitle>
                <CardDescription>Get answers to your questions</CardDescription>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6 p-6">
          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-6 text-center">
                <Phone className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <h3 className="font-semibold mb-1">Call Us</h3>
                <p className="text-sm text-muted-foreground mb-2">24/7 Support</p>
                <p className="font-semibold text-sm">1800-123-4567</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200">
              <CardContent className="pt-6 text-center">
                <Mail className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <h3 className="font-semibold mb-1">Email Us</h3>
                <p className="text-sm text-muted-foreground mb-2">Response in 24hrs</p>
                <p className="font-semibold text-sm">support@gaadiwala.com</p>
              </CardContent>
            </Card>

            <Card className="bg-purple-50 border-purple-200">
              <CardContent className="pt-6 text-center">
                <MessageCircle className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                <h3 className="font-semibold mb-1">Live Chat</h3>
                <p className="text-sm text-muted-foreground mb-2">Instant support</p>
                <Button size="sm" variant="outline" className="mt-1 bg-transparent">
                  Start Chat
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Getting Started */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Getting Started</h2>
            <div className="space-y-4 bg-muted p-4 rounded-lg">
              <div>
                <h3 className="font-semibold mb-2">1. Create an Account</h3>
                <p className="text-sm text-muted-foreground">
                  Sign up with your email (must be @gmail.com) and create a password with minimum 6 characters.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">2. Choose a Vehicle</h3>
                <p className="text-sm text-muted-foreground">
                  Browse through our 7 vehicle categories and select the one that suits your needs.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">3. Fill Booking Details</h3>
                <p className="text-sm text-muted-foreground">
                  Enter date, time, quantity, and pickup location. The fare will be calculated automatically.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">4. Select Payment Method</h3>
                <p className="text-sm text-muted-foreground">
                  Choose from UPI, Net Banking, or Cash on Delivery (COD). For COD, booking is instant.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">5. Track Your Booking</h3>
                <p className="text-sm text-muted-foreground">
                  View driver details and booking information on the confirmation page.
                </p>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="faq-1">
                <AccordionTrigger>How do I book a vehicle?</AccordionTrigger>
                <AccordionContent>
                  Select a vehicle category from the dashboard, fill in your booking details including date, time,
                  quantity, and location. Choose your payment method and confirm the booking. You'll see the driver
                  details and fare before confirming.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-2">
                <AccordionTrigger>What payment methods are accepted?</AccordionTrigger>
                <AccordionContent>
                  We accept three payment methods: UPI (instant payment through any UPI app), Net Banking (secure online
                  banking), and Cash on Delivery (pay the driver in cash). COD bookings are confirmed instantly, while
                  UPI and Net Banking require admin approval.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-3">
                <AccordionTrigger>Can I cancel or modify my booking?</AccordionTrigger>
                <AccordionContent>
                  Currently, you can contact our support team at 1800-123-4567 to cancel or modify your booking. We're
                  working on adding self-service cancellation features in the app.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-4">
                <AccordionTrigger>How is the fare calculated?</AccordionTrigger>
                <AccordionContent>
                  The fare is calculated based on the vehicle type and quantity. Each vehicle has a base fare, which is
                  multiplied by the number of vehicles you book. All prices are minimum/affordable rates for your
                  convenience.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-5">
                <AccordionTrigger>What if my driver doesn't arrive?</AccordionTrigger>
                <AccordionContent>
                  If your driver doesn't arrive within 15 minutes of the scheduled time, please call the driver using
                  the phone number provided in your booking confirmation. If there's still an issue, contact our support
                  team immediately at 1800-123-4567.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-6">
                <AccordionTrigger>Is my email required to be @gmail.com?</AccordionTrigger>
                <AccordionContent>
                  Yes, currently we only accept Gmail addresses for user registration. This helps us maintain secure
                  communication and account recovery. Make sure to use a valid @gmail.com email address when signing up.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-7">
                <AccordionTrigger>What vehicles are available?</AccordionTrigger>
                <AccordionContent>
                  We offer 7 vehicle categories: Bikes (₹50+), Auto (₹30+), Commercial Vehicles (₹200+), Mini Truck
                  (₹400+), Truck (₹800+), Ambulance (₹500+), and Mass Booking (₹1500+). Each category is priced
                  affordably for your needs.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-8">
                <AccordionTrigger>How do I logout?</AccordionTrigger>
                <AccordionContent>
                  You can logout anytime by clicking the "Logout" button in the top right corner of the dashboard or any
                  page. You don't need to close the app to logout.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Vehicle Categories Guide */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Vehicle Categories Guide</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Bikes & Auto</h3>
                  <p className="text-sm text-muted-foreground">
                    Perfect for quick rides within the city. Bikes start at ₹50 and Auto at ₹30. Ideal for solo
                    travelers or short distances.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Commercial Vehicles</h3>
                  <p className="text-sm text-muted-foreground">
                    For business and commercial use starting at ₹200. Suitable for professional transportation needs and
                    business trips.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Trucks & Mini Trucks</h3>
                  <p className="text-sm text-muted-foreground">
                    Heavy cargo (Truck ₹800+) and medium cargo (Mini Truck ₹400+) transportation. Perfect for moving
                    goods and materials.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Ambulance & Mass Booking</h3>
                  <p className="text-sm text-muted-foreground">
                    Emergency medical transport (₹500+) and group transportation services (₹1500+). Available for
                    special needs and events.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Troubleshooting */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Troubleshooting</h2>
            <div className="space-y-3">
              <Card>
                <CardContent className="pt-4">
                  <h3 className="font-semibold mb-1">Login Issues</h3>
                  <p className="text-sm text-muted-foreground">
                    Ensure you're using the correct email and password. Check if your email ends with @gmail.com. If you
                    forgot your password, please contact support.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-4">
                  <h3 className="font-semibold mb-1">Booking Not Confirmed</h3>
                  <p className="text-sm text-muted-foreground">
                    If you selected UPI or Net Banking, your booking requires admin approval. Check back later or
                    contact support. COD bookings are confirmed instantly.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-4">
                  <h3 className="font-semibold mb-1">Wrong Email Format Error</h3>
                  <p className="text-sm text-muted-foreground">
                    This error appears when your email doesn't end with @gmail.com. Please use a valid Gmail address for
                    registration.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-4">
                  <h3 className="font-semibold mb-1">Password Too Short</h3>
                  <p className="text-sm text-muted-foreground">
                    Your password must be at least 6 characters long. Create a stronger password with a mix of letters
                    and numbers.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-indigo-50 p-6 rounded-lg border-2 border-indigo-200">
            <h2 className="text-xl font-semibold mb-3">Still Need Help?</h2>
            <p className="text-muted-foreground mb-4">
              Our support team is available 24/7 to assist you with any questions or issues.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="bg-indigo-600 hover:bg-indigo-700 gap-2">
                <Phone className="w-4 h-4" />
                Call 1800-123-4567
              </Button>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Mail className="w-4 h-4" />
                Email Support
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
