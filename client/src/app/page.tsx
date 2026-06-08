// src/app/page.tsx
// Landing Page - place this file at: client/src/app/page.tsx

import Link from "next/link";

const stats = [
  { value: "500+", label: "Events Hosted" },
  { value: "50K+", label: "Students" },
  { value: "120+", label: "Colleges" },
  { value: "98%", label: "Satisfaction" },
];

const features = [
  {
    icon: "🎟️",
    title: "Instant Registration",
    desc: "Register for any event in seconds. No forms, no WhatsApp groups, no chaos.",
  },
  {
    icon: "📱",
    title: "QR Attendance",
    desc: "Get a unique QR code on registration. Organizers scan it at entry — done.",
  },
  {
    icon: "🏆",
    title: "Auto Certificates",
    desc: "Certificates are generated and sent automatically once results are uploaded.",
  },
  {
    icon: "📊",
    title: "Organizer Dashboard",
    desc: "Create events, manage registrations, upload results — all in one place.",
  },
];

const upcomingEvents = [
  { title: "TechFest 2025", category: "Technical", date: "Mar 15", seats: 200 },
  { title: "Startup Pitch Night", category: "Workshop", date: "Mar 22", seats: 80 },
  { title: "Cultural Fest", category: "Cultural", date: "Apr 1", seats: 500 },
  { title: "Hackathon 2025", category: "Hackathon", date: "Apr 10", seats: 150 },
];

const categoryColor: Record<string, string> = {
  Technical: "bg-blue-100 text-blue-700",
  Workshop: "bg-amber-100 text-amber-700",
  Cultural: "bg-pink-100 text-pink-700",
  Hackathon: "bg-purple-100 text-purple-700",
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-sans">

      {/* ── Navbar ── */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0a0a0f]/80 backdrop-blur border-b border-white/5">
        <span className="text-xl font-bold tracking-tight">
          Campus<span className="text-violet-400">Connect</span>
        </span>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm text-white/70 hover:text-white transition px-4 py-2"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="text-sm bg-violet-600 hover:bg-violet-500 transition text-white px-4 py-2 rounded-lg font-medium"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative flex flex-col items-center justify-center text-center min-h-screen px-4 pt-20 overflow-hidden">
        {/* background glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-700/20 rounded-full blur-[120px] pointer-events-none" />

        <span className="mb-5 inline-block text-xs font-semibold tracking-widest uppercase text-violet-400 bg-violet-400/10 border border-violet-400/20 px-4 py-1.5 rounded-full">
          College Event Management
        </span>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight mb-6 max-w-4xl">
          One platform for{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">
            every college event
          </span>
        </h1>

        <p className="text-white/50 text-lg md:text-xl max-w-xl mb-10">
          No more Google Forms. No more WhatsApp chaos. Register, attend, and
          get certified — all in one place.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/register"
            className="bg-violet-600 hover:bg-violet-500 transition text-white font-semibold px-8 py-3.5 rounded-xl text-base"
          >
            Start for free →
          </Link>
          <Link
            href="/events"
            className="bg-white/5 hover:bg-white/10 transition text-white/80 font-medium px-8 py-3.5 rounded-xl text-base border border-white/10"
          >
            Browse Events
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl w-full">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <span className="text-3xl font-bold text-white">{s.value}</span>
              <span className="text-sm text-white/40 mt-1">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Upcoming Events ── */}
      <section className="py-24 px-4 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold">Upcoming Events</h2>
          <Link href="/events" className="text-sm text-violet-400 hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {upcomingEvents.map((e) => (
            <div
              key={e.title}
              className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.06] transition group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColor[e.category]}`}
                >
                  {e.category}
                </span>
                <span className="text-xs text-white/40">{e.date}</span>
              </div>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-violet-300 transition">
                {e.title}
              </h3>
              <p className="text-sm text-white/40">{e.seats} seats available</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24 px-4 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">
          Everything you need
        </h2>
        <p className="text-center text-white/40 mb-14">
          Built for students and organizers at Indian colleges
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white/[0.03] border border-white/8 rounded-2xl p-7"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-2xl mx-auto bg-gradient-to-br from-violet-900/40 to-pink-900/20 border border-violet-500/20 rounded-3xl px-8 py-16">
          <h2 className="text-4xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-white/50 mb-8">
            Join thousands of students already using CampusConnect.
          </p>
          <Link
            href="/register"
            className="inline-block bg-violet-600 hover:bg-violet-500 transition text-white font-semibold px-10 py-4 rounded-xl text-base"
          >
            Create free account →
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-8 text-center text-white/30 text-sm">
        © 2025 CampusConnect. Built for students, by students.
      </footer>
    </div>
  );
}