import { useEffect, useMemo, useState } from "react";
import { CalendarEventModal } from "../components/calendar/CalendarEventModal";
import { CalendarGrid } from "../components/calendar/CalendarGrid";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "../components/ui/Icons";
import { fetchStudentCalendar } from "../services/api";

const FILTER_OPTIONS = [
  { id: "all", label: "All" },
  { id: "assignment", label: "Assignments" },
  { id: "event", label: "Events" },
  { id: "appointment", label: "Appointments" },
];

const LEGEND_ITEMS = [
  { label: "Due within 2 days", dot: "bg-red-500" },
  { label: "Deadline cluster", dot: "bg-amber-600" },
  { label: "Other", dot: "bg-indigo-600" },
  { label: "University event", dot: "bg-teal-600" },
];

export function CalendarPage() {
  const now = new Date();
  const [viewDate, setViewDate] = useState(
    () => new Date(now.getFullYear(), now.getMonth(), 1)
  );
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchStudentCalendar(controller.signal)
      .then((data) => {
        setEvents(Array.isArray(data) ? data : data?.events || []);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setEvents([]);
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const filteredEvents = useMemo(() => {
    if (activeFilter === "all") return events;
    return events.filter((item) => item.type === activeFilter);
  }, [events, activeFilter]);

  const monthLabel = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(viewDate);

  const handleToday = () => {
    const today = new Date();
    setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));
  };

  const handleMonthStep = (delta) => {
    setViewDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1)
    );
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* Header row */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Academic calendar
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            {monthLabel} · assignments, events and appointments
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" onClick={handleToday}>
            Today
          </Button>

          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white shadow-xs">
            <button
              type="button"
              onClick={() => handleMonthStep(-1)}
              aria-label="Previous month"
              className="rounded-l-lg p-2 text-slate-600 transition-colors hover:bg-slate-50"
            >
              <ChevronLeftIcon className="h-3.5 w-3.5" />
            </button>
            <span className="px-2.5 text-xs font-semibold text-slate-800">
              Month
            </span>
            <button
              type="button"
              onClick={() => handleMonthStep(1)}
              aria-label="Next month"
              className="rounded-r-lg p-2 text-slate-600 transition-colors hover:bg-slate-50"
            >
              <ChevronRightIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Category filter chips */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter calendar items"
      >
        {FILTER_OPTIONS.map((option) => {
          const isSelected = activeFilter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setActiveFilter(option.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14234B] ${
                isSelected
                  ? "bg-[#14234B] text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {isSelected && <CheckIcon className="h-3.5 w-3.5" />}
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>

      {/* Calendar grid */}
      {loading ? (
        <Card className="animate-pulse space-y-3">
          <div className="grid grid-cols-7 gap-2">
            {[1, 2, 3, 4, 5, 6, 7].map((col) => (
              <div key={col} className="h-4 rounded bg-slate-100" />
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 14 }, (_, i) => (
              <div key={i} className="h-20 rounded bg-slate-100/80" />
            ))}
          </div>
        </Card>
      ) : (
        <CalendarGrid
          year={viewDate.getFullYear()}
          month={viewDate.getMonth()}
          events={filteredEvents}
          onSelectEvent={setSelectedEvent}
        />
      )}

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-500">
        {LEGEND_ITEMS.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${item.dot}`} />
            {item.label}
          </span>
        ))}
      </div>

      <CalendarEventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
