import { Badge } from "../ui/Badge";
import { Card, CardHeader } from "../ui/Card";
import { FileTextIcon } from "../ui/Icons";

export function DeadlinesCard({ deadlines = [], onViewAll }) {
  return (
    <Card>
      <CardHeader
        title="Upcoming deadlines"
        actionLabel="View all"
        onAction={onViewAll}
      />

      {deadlines.length === 0 ? (
        <p className="py-4 text-xs text-slate-500">No upcoming deadlines.</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {deadlines.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-2.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <FileTextIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.meta}</p>
                </div>
              </div>

              <Badge
                variant={item.variant}
                className="ml-11 self-start sm:ml-0 sm:self-center"
              >
                {item.badge}
              </Badge>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
