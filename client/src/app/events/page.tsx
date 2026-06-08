"use client"

import { useEffect, useState } from "react"
import EventCard from "@/components/EventCard"

const CATEGORIES = ["All", "Technical", "Cultural", "Sports", "Workshop", "Hackathon"]

// Dummy data — replace with real API once friend is ready
const DUMMY_EVENTS = [
  { id: "1", title: "TechFest 2025", category: "Technical", venue: "Main Auditorium", startDate: "2025-03-15", maxParticipants: 200, status: "PUBLISHED" },
  { id: "2", title: "Startup Pitch Night", category: "Workshop", venue: "Seminar Hall B", startDate: "2025-03-22", maxParticipants: 80, status: "PUBLISHED" },
  { id: "3", title: "Cultural Fest", category: "Cultural", venue: "Open Air Theatre", startDate: "2025-04-01", maxParticipants: 500, status: "PUBLISHED" },
  { id: "4", title: "Hackathon 2025", category: "Hackathon", venue: "CS Block Lab", startDate: "2025-04-10", maxParticipants: 150, status: "PUBLISHED" },
  { id: "5", title: "Badminton Tournament", category: "Sports", venue: "Sports Complex", startDate: "2025-04-20", maxParticipants: 64, status: "PUBLISHED" },
  { id: "6", title: "Web Dev Workshop", category: "Workshop", venue: "Seminar Hall A", startDate: "2025-04-25", maxParticipants: 60, status: "PUBLISHED" },
]

export default function EventsPage() {
  const [events, setEvents] = useState(DUMMY_EVENTS)
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [loading, setLoading] = useState(false)

  // Uncomment this block when backend GET /api/events is ready:
  // useEffect(() => {
  //   setLoading(true)
  //   fetch("http://localhost:5000/api/events")
  //     .then(r => r.json())
  //     .then(data => setEvents(data))
  //     .finally(() => setLoading(false))
  // }, [])

  const filtered = events.filter(e => {
    const matchSearch = e.title.toLowerCase().includes(search.toLowerCase())
    const matchCategory = activeCategory === "All" || e.category === activeCategory
    return matchSearch && matchCategory
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Events</h1>
          <p className="text-gray-400 text-sm mb-6">Browse and register for upcoming college events</p>

          {/* Search */}
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full max-w-md border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 mb-4"
          />

          {/* Category filters */}
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                  activeCategory === cat
                    ? "bg-violet-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-5xl mx-auto px-6 py-10">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-64 animate-pulse border border-gray-100" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-lg font-medium">No events found</p>
            <p className="text-sm mt-1">Try a different search or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}