import { Card, CardHeader } from "../ui/Card";

export function AnnouncementsCard({ announcements = [], onViewAll }) {
  return (
    <Card>
      <CardHeader
        title="Recent announcements"
        actionLabel="View all"
        onAction={onViewAll}
      />

      {announcements.length === 0 ? (
        <p className="py-4 text-xs text-slate-500">No recent announcements.</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {announcements.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-900">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{item.meta}</p>
              </div>
              {item.unread && (
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#14234B]"
                  aria-label="Unread"
                />
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
