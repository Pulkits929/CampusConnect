type Event = {
    id: string
    title: string
    category: string
    venue: string
    startDate: string
    banner?: string
    maxParticipants?: number
    status: string
  }
  
  const categoryColor: Record<string, string> = {
    Technical:  "bg-blue-100 text-blue-700",
    Cultural:   "bg-pink-100 text-pink-700",
    Sports:     "bg-green-100 text-green-700",
    Workshop:   "bg-amber-100 text-amber-700",
    Hackathon:  "bg-purple-100 text-purple-700",
  }
  
  export default function EventCard({ event }: { event: Event }) {
    return (
      <a
        href={`/events/${event.id}`}
        className="block bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition group"
      >
        {/* Banner */}
        <div className="h-40 bg-gradient-to-br from-violet-100 to-purple-200 flex items-center justify-center overflow-hidden">
          {event.banner ? (
            <img src={event.banner} alt={event.title} className="w-full h-full object-cover" />
          ) : (
            <span className="text-4xl">🎪</span>
          )}
        </div>
  
        {/* Content */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColor[event.category] ?? "bg-gray-100 text-gray-600"}`}>
              {event.category}
            </span>
            <span className="text-xs text-gray-400">
              {new Date(event.startDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
            </span>
          </div>
  
          <h3 className="font-semibold text-gray-900 text-base mb-1 group-hover:text-violet-600 transition">
            {event.title}
          </h3>
  
          <p className="text-sm text-gray-400 flex items-center gap-1">
            📍 {event.venue}
          </p>
  
          {event.maxParticipants && (
            <p className="text-xs text-gray-400 mt-2">{event.maxParticipants} seats</p>
          )}
        </div>
      </a>
    )
  }