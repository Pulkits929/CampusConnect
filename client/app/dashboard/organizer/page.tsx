"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function OrganizerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      router.push("/login");
      return;
    }
    const userData = JSON.parse(storedUser);
    if (userData.role !== "ORGANIZER" && userData.role !== "ADMIN") {
      router.push("/dashboard/student");
      return;
    }
    setUser(userData);
  }, [router]);

  if (!user) return <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center">Redirecting...</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0a0a0f]/80 backdrop-blur border-b border-white/5">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Campus<span className="text-violet-400">Connect</span>
        </Link>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            router.push("/");
          }}
          className="text-sm bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg font-medium"
        >
          Logout
        </button>
      </nav>

      {/* Main Content */}
      <div className="pt-24 px-4 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Welcome, {user.name}!</h1>
        <p className="text-white/50 mb-8">Organizer Dashboard</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/dashboard/organizer/create-event">
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.06] transition cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">➕ Create Event</h3>
              <p className="text-white/50">Plan and publish a new event</p>
            </div>
          </Link>

          <Link href="/events">
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.06] transition cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">📋 My Events</h3>
              <p className="text-white/50">View and manage your events</p>
            </div>
          </Link>

          <Link href="/dashboard/organizer/registrations">
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.06] transition cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">👥 Registrations</h3>
              <p className="text-white/50">See who registered for your events</p>
            </div>
          </Link>

          <Link href="/dashboard/organizer/scan">
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.06] transition cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">📱 QR Scanner</h3>
              <p className="text-white/50">Check in attendees at your events</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
