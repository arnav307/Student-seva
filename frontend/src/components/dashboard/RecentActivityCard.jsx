import { Card, CardHeader } from "../ui/Card";

export function RecentActivityCard({ activities = [] }) {
  return (
    <Card>
      <CardHeader title="Recent activity" />

      {activities.length === 0 ? (
        <p className="py-4 text-xs text-slate-500">No recent activity.</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {activities.map((item) => (
            <div key={item.id} className="py-3 first:pt-0 last:pb-0">
              <p className="text-sm font-medium text-slate-900">{item.title}</p>
              <p className="mt-0.5 text-xs text-slate-500">{item.timestamp}</p>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
