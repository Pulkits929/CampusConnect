"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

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
  createdBy: string;
}

interface Registration {
  id: string;
  userId: string;
  eventId: string;
  status: string;
  createdAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
  event: {
    title: string;
  };
}

type TabType = "events" | "registrations" | "create";

export default function OrganizerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState("");
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>("events");
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Technical",
    venue: "",
    startDate: "",
    endDate: "",
    regDeadline: "",
    maxParticipants: 100,
    prize: "",
    rules: "",
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (!storedUser || !storedToken) {
      router.push("/login");
      return;
    }

    const userData = JSON.parse(storedUser);
    if (userData.email !== "organizer@test.com") {
      router.push("/");
      return;
    }

    setUser(userData);
    setToken(storedToken);
    fetchEvents(storedToken);
  }, [router]);

  const fetchEvents = async (authToken: string) => {
    try {
      const res = await fetch(`${API_URL}/api/events`, {
        headers: { "Authorization": `Bearer ${authToken}` },
      });
      const data = await res.json();
      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch events:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchRegistrations = async (eventId: string) => {
    try {
      const res = await fetch(`${API_URL}/api/registrations/${eventId}`);
      const data = await res.json();
      setRegistrations(Array.isArray(data) ? data : []);
      setSelectedEventId(eventId);
    } catch (err) {
      console.error("Failed to fetch registrations:", err);
    }
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const method = editingEvent ? "PUT" : "POST";
      const url = editingEvent
        ? `${API_URL}/api/events/${editingEvent.id}`
        : `${API_URL}/api/events`;

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          maxParticipants: parseInt(String(formData.maxParticipants)),
        }),
      });

      if (res.ok) {
        setFormData({
          title: "",
          description: "",
          category: "Technical",
          venue: "",
          startDate: "",
          endDate: "",
          regDeadline: "",
          maxParticipants: 100,
          prize: "",
          rules: "",
        });
        setEditingEvent(null);
        setActiveTab("events");
        fetchEvents(token);
      }
    } catch (err) {
      console.error("Failed to create/update event:", err);
    }
  };

  const handleDeleteEvent = async (eventId: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      const res = await fetch(`${API_URL}/api/events/${eventId}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` },
      });
      if (res.ok) {
        fetchEvents(token);
      }
    } catch (err) {
      console.error("Failed to delete event:", err);
    }
  };

  const handleEditEvent = (event: Event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      category: event.category,
      venue: event.venue,
      startDate: event.startDate.split("T")[0],
      endDate: event.endDate.split("T")[0],
      regDeadline: event.regDeadline.split("T")[0],
      maxParticipants: event.maxParticipants,
      prize: event.prize || "",
      rules: event.rules || "",
    });
    setActiveTab("create");
  };

  if (!user)
    return (
      <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center">
        Redirecting...
      </div>
    );

  const selectedEvent = events.find((e) => e.id === selectedEventId);
  const eventRegistrations = registrations.filter((r) => r.eventId === selectedEventId);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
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

      <div className="pt-24 px-4 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Welcome, {user.name}!</h1>
        <p className="text-white/50 mb-8">Organizer Dashboard - Full Control</p>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-white/10 flex-wrap">
          <button
            onClick={() => setActiveTab("events")}
            className={`px-6 py-3 font-semibold border-b-2 transition ${
              activeTab === "events"
                ? "border-violet-400 text-violet-400"
                : "border-transparent text-white/50 hover:text-white"
            }`}
          >
            📋 Your Events ({events.length})
          </button>
          <button
            onClick={() => setActiveTab("registrations")}
            className={`px-6 py-3 font-semibold border-b-2 transition ${
              activeTab === "registrations"
                ? "border-violet-400 text-violet-400"
                : "border-transparent text-white/50 hover:text-white"
            }`}
          >
            👥 Registrations
          </button>
          <button
            onClick={() => {
              setActiveTab("create");
              setEditingEvent(null);
              setFormData({
                title: "",
                description: "",
                category: "Technical",
                venue: "",
                startDate: "",
                endDate: "",
                regDeadline: "",
                maxParticipants: 100,
                prize: "",
                rules: "",
              });
            }}
            className={`px-6 py-3 font-semibold border-b-2 transition ${
              activeTab === "create"
                ? "border-violet-400 text-violet-400"
                : "border-transparent text-white/50 hover:text-white"
            }`}
          >
            ➕ {editingEvent ? "Edit Event" : "Create Event"}
          </button>
        </div>

        {/* Events Tab */}
        {activeTab === "events" && (
          <div>
            {loading ? (
              <p className="text-white/50">Loading events...</p>
            ) : events.length === 0 ? (
              <p className="text-white/50">No events yet. Create one!</p>
            ) : (
              <div className="space-y-4">
                {events.map((event) => (
                  <div
                    key={event.id}
                    className="bg-white/[0.03] border border-white/8 rounded-2xl p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-white/50">Category</p>
                            <p className="text-white">{event.category}</p>
                          </div>
                          <div>
                            <p className="text-white/50">Venue</p>
                            <p className="text-white">{event.venue}</p>
                          </div>
                          <div>
                            <p className="text-white/50">Max Participants</p>
                            <p className="text-white">{event.maxParticipants}</p>
                          </div>
                          <div>
                            <p className="text-white/50">Status</p>
                            <p className="text-white">{event.status}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => {
                            setActiveTab("registrations");
                            fetchRegistrations(event.id);
                          }}
                          className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium"
                        >
                          👥 View
                        </button>
                        <button
                          onClick={() => handleEditEvent(event)}
                          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDeleteEvent(event.id)}
                          className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                    <p className="text-white/70 mb-4">{event.description}</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-white/50">
                      <div>
                        <p>Starts: {new Date(event.startDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p>Ends: {new Date(event.endDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p>Reg Deadline: {new Date(event.regDeadline).toLocaleDateString()}</p>
                      </div>
                      {event.prize && (
                        <div>
                          <p>Prize: {event.prize}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Registrations Tab */}
        {activeTab === "registrations" && (
          <div>
            {events.length === 0 ? (
              <p className="text-white/50">No events yet.</p>
            ) : (
              <div className="space-y-6">
                {/* Event Selection */}
                <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6">
                  <h2 className="text-xl font-bold mb-4">Select Event</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {events.map((event) => (
                      <button
                        key={event.id}
                        onClick={() => fetchRegistrations(event.id)}
                        className={`p-4 rounded-lg border-2 transition text-left ${
                          selectedEventId === event.id
                            ? "bg-violet-600/20 border-violet-400"
                            : "bg-white/5 border-white/10 hover:border-white/20"
                        }`}
                      >
                        <p className="font-semibold">{event.title}</p>
                        <p className="text-sm text-white/50">{event.category}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Registrations List */}
                {selectedEvent && (
                  <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6">
                    <h2 className="text-2xl font-bold mb-4">
                      {selectedEvent.title} - {eventRegistrations.length} Registrations
                    </h2>

                    {eventRegistrations.length === 0 ? (
                      <p className="text-white/50">No registrations yet.</p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-white/10">
                              <th className="text-left py-3 px-4 text-white/50 font-semibold">
                                Name
                              </th>
                              <th className="text-left py-3 px-4 text-white/50 font-semibold">
                                Email
                              </th>
                              <th className="text-left py-3 px-4 text-white/50 font-semibold">
                                Phone
                              </th>
                              <th className="text-left py-3 px-4 text-white/50 font-semibold">
                                Registered On
                              </th>
                              <th className="text-left py-3 px-4 text-white/50 font-semibold">
                                Status
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {eventRegistrations.map((reg) => (
                              <tr
                                key={reg.id}
                                className="border-b border-white/5 hover:bg-white/[0.02]"
                              >
                                <td className="py-3 px-4 text-white">{reg.user.name}</td>
                                <td className="py-3 px-4 text-white">{reg.user.email}</td>
                                <td className="py-3 px-4 text-white">
                                  {reg.user.phone || "N/A"}
                                </td>
                                <td className="py-3 px-4 text-white/70 text-sm">
                                  {new Date(reg.createdAt).toLocaleDateString()}{" "}
                                  {new Date(reg.createdAt).toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </td>
                                <td className="py-3 px-4">
                                  <span className="bg-green-600/20 text-green-300 px-3 py-1 rounded-full text-sm">
                                    {reg.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Create Event Tab */}
        {activeTab === "create" && (
          <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-8 max-w-2xl">
            <h2 className="text-2xl font-bold mb-6">
              {editingEvent ? "Edit Event" : "Create New Event"}
            </h2>
            <form onSubmit={handleCreateEvent} className="space-y-4">
              <div>
                <label className="block text-sm text-white/60 mb-2">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                  placeholder="Event Title"
                />
              </div>

              <div>
                <label className="block text-sm text-white/60 mb-2">
                  Description *
                </label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                  placeholder="Event Description"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-white/60 mb-2">Category *</label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                  >
                    <option value="Technical">Technical</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Hackathon">Hackathon</option>
                    <option value="Sports">Sports</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">Venue *</label>
                  <input
                    type="text"
                    required
                    value={formData.venue}
                    onChange={(e) =>
                      setFormData({ ...formData, venue: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                    placeholder="Venue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-white/60 mb-2">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) =>
                      setFormData({ ...formData, startDate: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">
                    End Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.endDate}
                    onChange={(e) =>
                      setFormData({ ...formData, endDate: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-white/60 mb-2">
                    Registration Deadline *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.regDeadline}
                    onChange={(e) =>
                      setFormData({ ...formData, regDeadline: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">
                    Max Participants *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.maxParticipants}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        maxParticipants: parseInt(e.target.value),
                      })
                    }
                    className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-white/60 mb-2">Prize Pool</label>
                <input
                  type="text"
                  value={formData.prize}
                  onChange={(e) =>
                    setFormData({ ...formData, prize: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                  placeholder="e.g., ₹50,000"
                />
              </div>

              <div>
                <label className="block text-sm text-white/60 mb-2">Rules</label>
                <textarea
                  value={formData.rules}
                  onChange={(e) =>
                    setFormData({ ...formData, rules: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                  placeholder="Event rules (one per line)"
                  rows={3}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-violet-600 hover:bg-violet-500 text-white font-semibold py-3 rounded-lg"
                >
                  {editingEvent ? "Update Event" : "Create Event"}
                </button>
                {editingEvent && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingEvent(null);
                      setFormData({
                        title: "",
                        description: "",
                        category: "Technical",
                        venue: "",
                        startDate: "",
                        endDate: "",
                        regDeadline: "",
                        maxParticipants: 100,
                        prize: "",
                        rules: "",
                      });
                    }}
                    className="flex-1 bg-gray-600 hover:bg-gray-500 text-white font-semibold py-3 rounded-lg"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
