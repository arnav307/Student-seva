import { Card, CardHeader } from "../ui/Card";
import { CalendarIcon } from "../ui/Icons";

export function UpcomingEventsCard({ events = [], onViewAll }) {
  return (
    <Card>
      <CardHeader
        title="Upcoming events"
        actionLabel="View all"
        onAction={onViewAll}
      />

      {events.length === 0 ? (
        <p className="py-4 text-xs text-slate-500">No upcoming events.</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {events.map((event) => (
            <div
              key={event.id}
              className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
            >
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <CalendarIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-900">
                  {event.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{event.meta}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
