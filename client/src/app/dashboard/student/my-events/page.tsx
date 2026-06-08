"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Registration {
  id: string;
  userId: string;
  eventId: string;
  status: string;
  qrCode: string;
  checkedIn: boolean;
  createdAt: string;
  event: {
    title: string;
    category: string;
    venue: string;
    startDate: string;
    endDate: string;
  };
}

export default function MyEventsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState("");
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (!storedUser || !storedToken) {
      router.push("/login");
      return;
    }

    setUser(JSON.parse(storedUser));
    setToken(storedToken);
    fetchRegistrations(storedToken);
  }, [router]);

  const fetchRegistrations = async (authToken: string) => {
    try {
      const res = await fetch(`${API_URL}/api/registrations/my`, {
        headers: { "Authorization": `Bearer ${authToken}` },
      });
      const data = await res.json();
      setRegistrations(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch registrations:", err);
    } finally {
      setLoading(false);
    }
  };

  if (!user)
    return (
      <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center">
        Redirecting...
      </div>
    );

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0a0a0f]/80 backdrop-blur border-b border-white/5">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Campus<span className="text-violet-400">Connect</span>
        </Link>
        <div className="flex gap-4">
          <Link
            href="/dashboard/student"
            className="text-sm text-white/70 hover:text-white px-4 py-2"
          >
            Dashboard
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
        </div>
      </nav>

      <div className="pt-24 px-4 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">My Registrations</h1>
        <p className="text-white/50 mb-8">Events you have registered for</p>

        {loading ? (
          <p className="text-white/50">Loading...</p>
        ) : registrations.length === 0 ? (
          <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-8 text-center">
            <p className="text-white/50 mb-4">You haven't registered for any events yet</p>
            <Link
              href="/events"
              className="inline-block bg-violet-600 hover:bg-violet-500 text-white font-semibold px-6 py-3 rounded-lg"
            >
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {registrations.map((reg) => (
              <div
                key={reg.id}
                className="bg-white/[0.03] border border-white/8 rounded-2xl p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{reg.event.title}</h3>
                    <p className="text-white/50 text-sm">{reg.event.category}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      reg.checkedIn
                        ? "bg-green-600/20 text-green-300"
                        : "bg-blue-600/20 text-blue-300"
                    }`}
                  >
                    {reg.checkedIn ? "✅ Checked In" : "📋 Registered"}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-white/70 mb-4">
                  <p>📍 {reg.event.venue}</p>
                  <p>📅 {new Date(reg.event.startDate).toLocaleDateString()}</p>
                  <p>🔗 Registered: {new Date(reg.createdAt).toLocaleDateString()}</p>
                </div>

                {reg.qrCode && (
                  <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-4">
                    <p className="text-xs text-white/50 mb-2">Your QR Code</p>
                    <p className="font-mono text-sm text-white/80">{reg.qrCode}</p>
                  </div>
                )}

                <button className="w-full bg-violet-600 hover:bg-violet-500 text-white font-semibold py-2 rounded-lg text-sm">
                  View QR Code
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
