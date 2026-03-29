export interface User {
  email: string
  phone?: string
  password: string
}

export interface Booking {
  id: string
  userId: string
  vehicleType: string
  date: string
  time: string
  quantity: number
  location: string
  fare: number
  paymentMethod: "UPI" | "Net Banking" | "COD"
  driverName: string
  driverPhone: string
  status: "pending" | "accepted" | "rejected" | "completed"
  createdAt: string
}

export interface AuthContextType {
  user: User | null
  isAdmin: boolean
  login: (email: string, password: string) => Promise<boolean>
  signup: (email: string, phone: string, password: string) => Promise<boolean>
  logout: () => void
}
