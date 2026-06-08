"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  venue: string;
  startDate: string;
  endDate: string;
  regDeadline: string;
  maxParticipants: number;
  prize: string;
  rules: string;
  status: string;
  organizer: { name: string; email: string };
}

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        const res = await fetch(`${api}/api/events/${params.id}`);
        if (!res.ok) throw new Error("Event not found");
        const data = await res.json();
        setEvent(data);
      } catch (err) {
        setError("Failed to load event");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [params.id]);

  if (loading) return <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center">Loading...</div>;
  if (error) return <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center text-red-400">{error}</div>;
  if (!event) return <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center">Event not found</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0a0a0f]/80 backdrop-blur border-b border-white/5">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Campus<span className="text-violet-400">Connect</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/events" className="text-sm text-white/70 hover:text-white px-4 py-2">
            Back to Events
          </Link>
          <Link href="/login" className="text-sm bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-lg font-medium">
            Login to Register
          </Link>
        </div>
      </nav>

      {/* Content */}
      <div className="pt-24 px-4 max-w-3xl mx-auto">
        <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-8">
          <h1 className="text-4xl font-bold mb-4">{event.title}</h1>
          <p className="text-white/50 mb-6">{event.description}</p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div>
              <p className="text-white/50 text-sm">Category</p>
              <p className="text-lg font-semibold">{event.category}</p>
            </div>
            <div>
              <p className="text-white/50 text-sm">Venue</p>
              <p className="text-lg font-semibold">{event.venue}</p>
            </div>
            <div>
              <p className="text-white/50 text-sm">Starts</p>
              <p className="text-lg font-semibold">{new Date(event.startDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-white/50 text-sm">Ends</p>
              <p className="text-lg font-semibold">{new Date(event.endDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-white/50 text-sm">Registration Deadline</p>
              <p className="text-lg font-semibold">{new Date(event.regDeadline).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-white/50 text-sm">Seats Available</p>
              <p className="text-lg font-semibold">{event.maxParticipants}</p>
            </div>
          </div>

          {event.prize && (
            <div className="mb-6">
              <p className="text-white/50 text-sm">Prize Pool</p>
              <p className="text-lg font-semibold">{event.prize}</p>
            </div>
          )}

          {event.rules && (
            <div className="mb-6">
              <p className="text-white/50 text-sm">Rules</p>
              <p className="text-white whitespace-pre-wrap">{event.rules}</p>
            </div>
          )}

          <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-6">
            <p className="text-white/50 text-sm">Organized by</p>
            <p className="text-lg font-semibold">{event.organizer.name}</p>
            <p className="text-white/50 text-sm">{event.organizer.email}</p>
          </div>

          <button className="w-full bg-violet-600 hover:bg-violet-500 text-white font-semibold py-3 rounded-lg">
            Register for Event
          </button>
        </div>
      </div>
    </div>
  );
}
