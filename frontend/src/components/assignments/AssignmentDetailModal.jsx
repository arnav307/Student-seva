import { useEffect } from "react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { CalendarIcon, CloseIcon, FileTextIcon } from "../ui/Icons";

export function AssignmentDetailModal({ assignment, onClose }) {
  useEffect(() => {
    if (!assignment) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [assignment, onClose]);

  if (!assignment) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="assignment-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-5 shadow-xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {assignment.courseCode && (
              <Badge variant="info">{assignment.courseCode}</Badge>
            )}
            {assignment.status && (
              <Badge
                variant={
                  assignment.status.toLowerCase().includes("graded")
                    ? "success"
                    : "neutral"
                }
              >
                {assignment.status}
              </Badge>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close assignment details"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <h2
          id="assignment-modal-title"
          className="mt-3 text-lg font-semibold tracking-tight text-slate-900"
        >
          {assignment.title}
        </h2>

        <div className="mt-4 space-y-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-xs text-slate-600">
          {assignment.dueDate && (
            <div className="flex items-center gap-2.5">
              <CalendarIcon className="h-4 w-4 shrink-0 text-slate-400" />
              <span>Due: {assignment.dueDate}</span>
            </div>
          )}
          {assignment.urgency && (
            <div className="flex items-center gap-2.5">
              <FileTextIcon className="h-4 w-4 shrink-0 text-slate-400" />
              <span>Priority: {assignment.urgency}</span>
            </div>
          )}
        </div>

        {assignment.feedback && (
          <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
            <p className="text-xs font-semibold text-emerald-900">
              Instructor feedback
            </p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-800">
              {assignment.feedback}
            </p>
          </div>
        )}

        <div className="mt-5 flex justify-end">
          <Button variant="primary" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
