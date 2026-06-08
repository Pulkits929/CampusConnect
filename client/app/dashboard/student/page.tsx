"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function StudentDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      router.push("/login");
      return;
    }
    setUser(JSON.parse(storedUser));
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
        <p className="text-white/50 mb-8">Student Dashboard</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/events">
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.06] transition cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">🎟️ Browse Events</h3>
              <p className="text-white/50">Find and register for upcoming events</p>
            </div>
          </Link>

          <Link href="/dashboard/student/my-events">
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.06] transition cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">📋 My Registrations</h3>
              <p className="text-white/50">View events you've registered for</p>
            </div>
          </Link>

          <Link href="/dashboard/student/certificates">
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.06] transition cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">🏆 Certificates</h3>
              <p className="text-white/50">Download your achievement certificates</p>
            </div>
          </Link>

          <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-2">👤 Profile</h3>
            <p className="text-white/50 mb-4">Email: {user.email}</p>
            <p className="text-white/50">College: {user.college || "Not set"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
