"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Event {
  id: string;
  title: string;
  category: string;
  venue: string;
  startDate: string;
  maxParticipants: number;
  organizer: { name: string };
}

const categoryColor: Record<string, string> = {
  Technical: "bg-blue-100 text-blue-700",
  Workshop: "bg-amber-100 text-amber-700",
  Cultural: "bg-pink-100 text-pink-700",
  Hackathon: "bg-purple-100 text-purple-700",
};

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        const res = await fetch(`${api}/api/events`);
        const data = await res.json();
        setEvents(data);
      } catch (err) {
        setError("Failed to load events");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0a0a0f]/80 backdrop-blur border-b border-white/5">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Campus<span className="text-violet-400">Connect</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm text-white/70 hover:text-white px-4 py-2">
            Login
          </Link>
          <Link href="/register" className="text-sm bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-lg font-medium">
            Register
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-24 px-4 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">All Events</h1>
        <p className="text-white/50 mb-8">Discover and register for upcoming events</p>

        {loading && <div className="text-white/50">Loading events...</div>}
        {error && <div className="text-red-400">{error}</div>}

        {!loading && events.length === 0 && (
          <div className="text-white/50">No events found</div>
        )}

        {!loading && events.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {events.map((event) => (
              <Link key={event.id} href={`/events/${event.id}`}>
                <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.06] transition group cursor-pointer">
                  <div className="flex items-start justify-between mb-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColor[event.category] || "bg-gray-100 text-gray-700"}`}>
                      {event.category}
                    </span>
                    <span className="text-xs text-white/40">
                      {new Date(event.startDate).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-violet-300 transition">
                    {event.title}
                  </h3>
                  <p className="text-sm text-white/40 mb-2">{event.venue}</p>
                  <p className="text-sm text-white/40">
                    {event.maxParticipants} seats • By {event.organizer.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
