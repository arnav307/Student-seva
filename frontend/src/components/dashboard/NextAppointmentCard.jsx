import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card, CardHeader } from "../ui/Card";

export function NextAppointmentCard({ appointment, onViewQueue }) {
  return (
    <Card>
      <CardHeader title="Next appointment" />

      {!appointment ? (
        <p className="py-4 text-xs text-slate-500">No upcoming appointments.</p>
      ) : (
        <>
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {appointment.title}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">{appointment.meta}</p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-indigo-50/70 px-4 py-3.5 sm:gap-4">
            <span className="text-xl font-bold tracking-tight text-[#14234B]">
              {appointment.token}
            </span>
            <div>
              <p className="text-[11px] font-medium text-slate-500">
                {appointment.tokenLabel || "Queue token"}
              </p>
              <Badge variant="info" className="mt-1">
                {appointment.status}
              </Badge>
            </div>
          </div>

          <Button
            variant="secondary"
            onClick={onViewQueue}
            className="mt-4 w-full"
          >
            View queue status
          </Button>
        </>
      )}
    </Card>
  );
}
