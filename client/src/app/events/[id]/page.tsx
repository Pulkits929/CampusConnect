"use client"

import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function EventDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [event, setEvent] = useState<any>(null)
  const [registering, setRegistering] = useState(false)
  const [registered, setRegistered] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
    fetch(`${API_URL}/api/events/${id}`)
      .then(r => r.json())
      .then(setEvent)
      .catch(err => console.error("Failed to fetch event:", err))
  }, [id])

  if (!event) return (
    <div className="min-h-screen flex items-center justify-center text-gray-400">
      Event not found.
    </div>
  )

  const handleRegister = async () => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }

    setRegistering(true)
    setMessage("")
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
      const res = await fetch(`${API_URL}/api/registrations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ eventId: event.id })
      })

      const data = await res.json()

      if (res.ok) {
        setRegistered(true)
        setMessage("✅ Successfully registered!")
      } else {
        setMessage(`❌ ${data.message || "Registration failed"}`)
      }
    } catch (err) {
      setMessage("❌ Failed to register. Make sure backend is running.")
      console.error("Registration error:", err)
    } finally {
      setRegistering(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <div className="h-56 bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center">
        <span className="text-6xl">🎪</span>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10">
        {/* Title row */}
        <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
          <div>
            <span className="text-xs font-semibold bg-violet-100 text-violet-700 px-3 py-1 rounded-full">
              {event.category}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mt-3">{event.title}</h1>
          </div>

          {registered ? (
            <div className="bg-green-50 border border-green-200 text-green-700 px-5 py-3 rounded-xl text-sm font-medium">
              ✅ Registered! Check your dashboard for QR code.
            </div>
          ) : (
            <div>
              <button
                onClick={handleRegister}
                disabled={registering}
                className="bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white font-semibold px-8 py-3 rounded-xl transition"
              >
                {registering ? "Registering..." : "Register Now"}
              </button>
              {message && (
                <p className={`mt-3 text-sm font-medium ${
                  message.includes("✅") ? "text-green-600" : "text-red-600"
                }`}>
                  {message}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Venue", value: event.venue },
            { label: "Start Date", value: new Date(event.startDate).toLocaleDateString("en-IN") },
            { label: "Deadline", value: new Date(event.regDeadline).toLocaleDateString("en-IN") },
            { label: "Seats", value: event.maxParticipants },
          ].map(item => (
            <div key={item.label} className="bg-white border border-gray-100 rounded-xl p-4">
              <p className="text-xs text-gray-400 mb-1">{item.label}</p>
              <p className="text-sm font-semibold text-gray-800">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Prize */}
        {event.prize && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-6">
            <p className="text-sm font-semibold text-amber-800">🏆 Prize Pool</p>
            <p className="text-amber-700 mt-1">{event.prize}</p>
          </div>
        )}

        {/* Description */}
        <div className="bg-white border border-gray-100 rounded-xl p-6 mb-4">
          <h2 className="font-semibold text-gray-900 mb-3">About this event</h2>
          <p className="text-gray-600 text-sm leading-relaxed">{event.description}</p>
        </div>

        {/* Rules */}
        {event.rules && (
          <div className="bg-white border border-gray-100 rounded-xl p-6">
            <h2 className="font-semibold text-gray-900 mb-3">Rules</h2>
            <pre className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap font-sans">{event.rules}</pre>
          </div>
        )}
      </div>
    </div>
  )
}