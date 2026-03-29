"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { User, AuthContextType } from "@/types"
import { db } from "@/firebase/db"
import { setDoc, doc } from "firebase/firestore"

// 🔥 Firebase imports
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "@/firebase/auth"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const storedUser = localStorage.getItem("gaadiwala_user")
    const storedAdmin = localStorage.getItem("gaadiwala_admin")

    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    if (storedAdmin) {
      setIsAdmin(true)
    }
  }, [])

  // 🔐 LOGIN WITH FIREBASE
  const login = async (email: string, password: string): Promise<boolean> => {
    if (email === "Admin@gmail.com" && password === "Admin@123") {
      localStorage.setItem("gaadiwala_admin", "true")
      setIsAdmin(true)
      return true
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)

      const loggedInUser = {
        email: userCredential.user.email,
      }

      setUser(loggedInUser as User)
      localStorage.setItem("gaadiwala_user", JSON.stringify(loggedInUser))

      return true
    } catch (error) {
      return false
    }
  }

  // 📝 SIGNUP WITH FIREBASE + FIRESTORE ✅
  const signup = async (email: string, phone: string, password: string): Promise<boolean> => {
    if (!email.endsWith("@gmail.com")) {
      throw new Error("Wrong Email Format")
    }

    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters")
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)

      // 🔥 SAVE USER DATA IN FIRESTORE
      await setDoc(doc(db, "users", userCredential.user.uid), {
        email,
        phone
      })

      return true
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

  const logout = () => {
    setUser(null)
    setIsAdmin(false)
    localStorage.removeItem("gaadiwala_user")
    localStorage.removeItem("gaadiwala_admin")
  }

  return (
    <AuthContext.Provider value={{ user, isAdmin, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}