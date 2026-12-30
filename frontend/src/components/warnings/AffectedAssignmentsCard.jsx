import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card, CardHeader } from "../ui/Card";
import { FileTextIcon } from "../ui/Icons";

function getUrgencyVariant(urgency = "") {
  const normalized = urgency.toLowerCase();
  if (
    normalized.includes("overdue") ||
    normalized.includes("2 day") ||
    normalized.includes("1 day") ||
    normalized.includes("today")
  ) {
    return "danger";
  }
  if (
    normalized.includes("3 day") ||
    normalized.includes("4 day") ||
    normalized.includes("5 day")
  ) {
    return "warning";
  }
  return "info";
}

export function AffectedAssignmentsCard({ assignments = [], onInspect }) {
  return (
    <Card>
      <CardHeader title="Affected assignments" />

      {assignments.length === 0 ? (
        <p className="py-4 text-xs text-slate-500">
          No affected assignments in this window.
        </p>
      ) : (
        <div className="divide-y divide-slate-100">
          {assignments.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <FileTextIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {[item.courseCode, item.dueDate].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </div>

              <div className="ml-11 flex flex-wrap items-center gap-2.5 sm:ml-0 sm:shrink-0">
                {item.urgency && (
                  <Badge variant={getUrgencyVariant(item.urgency)}>
                    {item.urgency}
                  </Badge>
                )}
                <Button
                  variant="secondary"
                  onClick={() => onInspect(item)}
                  className="px-3 py-1.5"
                >
                  Inspect
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
