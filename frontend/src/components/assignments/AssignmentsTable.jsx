import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

function getStatusVariant(status = "") {
  const normalized = status.toLowerCase();
  if (normalized.includes("graded")) return "success";
  if (normalized.includes("draft") || normalized.includes("submitted")) {
    return "info";
  }
  return "neutral";
}

function getUrgencyVariant(urgency = "") {
  const normalized = urgency.toLowerCase();
  if (normalized.includes("completed")) return "neutral";
  if (normalized.includes("overdue") || normalized.includes("2 day") || normalized.includes("1 day") || normalized.includes("today")) {
    return "danger";
  }
  if (normalized.includes("3 day") || normalized.includes("4 day") || normalized.includes("5 day")) {
    return "warning";
  }
  return "info";
}

function AssignmentAction({ item, onSelect }) {
  const isGraded = (item.status || "").toLowerCase().includes("graded");

  if (isGraded) {
    return (
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="rounded-md px-2 py-1 text-xs font-semibold text-[#14234B] transition-colors hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14234B]"
      >
        Feedback
      </button>
    );
  }

  return (
    <Button
      variant="secondary"
      onClick={() => onSelect(item)}
      className="px-3 py-1.5"
    >
      Open
    </Button>
  );
}

export function AssignmentsTable({ assignments = [], onSelectAssignment }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200/80 bg-slate-50/70 text-xs font-medium text-slate-500">
              <th className="px-5 py-3 font-medium">Assignment</th>
              <th className="px-4 py-3 font-medium">Course</th>
              <th className="px-4 py-3 font-medium">Due date</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Urgency</th>
              <th className="px-5 py-3 text-right font-medium">
                <span className="sr-only">Action</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {assignments.map((item) => (
              <tr
                key={item.id}
                className="transition-colors hover:bg-slate-50/60"
              >
                <td className="px-5 py-3.5 text-sm font-semibold text-slate-900">
                  {item.title}
                </td>
                <td className="px-4 py-3.5 text-xs font-medium text-slate-500">
                  {item.courseCode}
                </td>
                <td className="px-4 py-3.5 text-xs text-slate-500">
                  {item.dueDate}
                </td>
                <td className="px-4 py-3.5">
                  <Badge variant={getStatusVariant(item.status)}>
                    {item.status}
                  </Badge>
                </td>
                <td className="px-4 py-3.5">
                  <Badge variant={getUrgencyVariant(item.urgency)}>
                    {item.urgency}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <AssignmentAction
                    item={item}
                    onSelect={onSelectAssignment}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="divide-y divide-slate-100 md:hidden">
        {assignments.map((item) => (
          <div key={item.id} className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {[item.courseCode, item.dueDate].filter(Boolean).join(" · ")}
                </p>
              </div>
              <AssignmentAction item={item} onSelect={onSelectAssignment} />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={getStatusVariant(item.status)}>
                {item.status}
              </Badge>
              <Badge variant={getUrgencyVariant(item.urgency)}>
                {item.urgency}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
