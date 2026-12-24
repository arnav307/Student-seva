import { useEffect } from "react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { ClockIcon, CloseIcon, MapPinIcon, UserIcon } from "../ui/Icons";

export function CourseDetailModal({ course, onClose }) {
  useEffect(() => {
    if (!course) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-5 shadow-xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="info">{course.code}</Badge>
            {course.category && (
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                {course.category}
              </span>
            )}
            {course.credits != null && (
              <span className="text-xs font-medium text-slate-500">
                {course.credits} credits
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close course details"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <h2
          id="course-modal-title"
          className="mt-3 text-lg font-semibold tracking-tight text-slate-900"
        >
          {course.title}
        </h2>

        {course.description && (
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            {course.description}
          </p>
        )}

        <div className="mt-4 space-y-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-xs text-slate-600">
          {course.instructor && (
            <div className="flex items-center gap-2.5">
              <UserIcon className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{course.instructor}</span>
            </div>
          )}
          {course.schedule && (
            <div className="flex items-center gap-2.5">
              <ClockIcon className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{course.schedule}</span>
            </div>
          )}
          {course.location && (
            <div className="flex items-center gap-2.5">
              <MapPinIcon className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{course.location}</span>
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
