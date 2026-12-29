import { useEffect } from "react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { CalendarIcon, ClockIcon, CloseIcon, MapPinIcon } from "../ui/Icons";

const TYPE_VARIANTS = {
  assignment: "warning",
  appointment: "info",
  event: "success",
};

export function CalendarEventModal({ event, onClose }) {
  useEffect(() => {
    if (!event) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="calendar-event-title"
    >
      <div
        className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {event.type && (
              <Badge variant={TYPE_VARIANTS[event.type] || "neutral"}>
                {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
              </Badge>
            )}
            {event.courseCode && <Badge variant="info">{event.courseCode}</Badge>}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close event details"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <h2
          id="calendar-event-title"
          className="mt-3 text-lg font-semibold tracking-tight text-slate-900"
        >
          {event.title}
        </h2>

        {event.description && (
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            {event.description}
          </p>
        )}

        <div className="mt-4 space-y-2 rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-xs text-slate-600">
          {event.date && (
            <div className="flex items-center gap-2.5">
              <CalendarIcon className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{event.date}</span>
            </div>
          )}
          {event.time && (
            <div className="flex items-center gap-2.5">
              <ClockIcon className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{event.time}</span>
            </div>
          )}
          {event.location && (
            <div className="flex items-center gap-2.5">
              <MapPinIcon className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{event.location}</span>
            </div>
          )}
        </div>

        <div className="mt-5 flex justify-end">
          <Button variant="primary" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
