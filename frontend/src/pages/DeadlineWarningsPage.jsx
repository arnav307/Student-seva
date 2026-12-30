import { useEffect, useState } from "react";
import { AssignmentDetailModal } from "../components/assignments/AssignmentDetailModal";
import { Button } from "../components/ui/Button";
import { Card, CardHeader } from "../components/ui/Card";
import { AlertTriangleIcon } from "../components/ui/Icons";
import { AffectedAssignmentsCard } from "../components/warnings/AffectedAssignmentsCard";
import { SuggestedStepsCard } from "../components/warnings/SuggestedStepsCard";
import { fetchStudentDeadlineWarnings } from "../services/api";

export function DeadlineWarningsPage({ onNavigate }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inspectedAssignment, setInspectedAssignment] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchStudentDeadlineWarnings(controller.signal)
      .then((response) => {
        setData(response);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setData(null);
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const cluster = data?.cluster || null;
  const affectedAssignments = data?.affectedAssignments || [];
  const suggestedSteps = data?.suggestedSteps || [];
  const detectionReason = data?.detectionReason || "";
  const hasWarning = Boolean(cluster || affectedAssignments.length > 0);

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* Header row */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Deadline warnings
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            {data?.ruleSummary ||
              "We check your enrolled courses for clustered deadlines using a simple rule: 3 or more within 3 days."}
          </p>
        </div>

        <Button
          variant="secondary"
          onClick={() => onNavigate("calendar")}
          className="self-start sm:self-center"
        >
          Open calendar
        </Button>
      </div>

      {loading ? (
        <div className="space-y-5">
          <Card className="animate-pulse space-y-2">
            <div className="h-5 w-1/3 rounded bg-slate-100" />
            <div className="h-3.5 w-2/3 rounded bg-slate-100" />
          </Card>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <Card className="animate-pulse space-y-4 lg:col-span-2">
              <div className="h-4 w-40 rounded bg-slate-100" />
              <div className="h-10 rounded bg-slate-100" />
              <div className="h-10 rounded bg-slate-100" />
            </Card>
            <Card className="animate-pulse space-y-3">
              <div className="h-4 w-36 rounded bg-slate-100" />
              <div className="h-4 w-full rounded bg-slate-100" />
              <div className="h-4 w-5/6 rounded bg-slate-100" />
            </Card>
          </div>
        </div>
      ) : !hasWarning ? (
        <Card className="py-10 text-center">
          <p className="text-sm font-medium text-slate-900">
            No deadline clusters detected
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Your upcoming coursework deadlines do not overlap within a 3-day
            window.
          </p>
          <Button
            variant="secondary"
            onClick={() => onNavigate("calendar")}
            className="mt-4"
          >
            Open calendar
          </Button>
        </Card>
      ) : (
        <>
          {cluster && (
            <div className="flex items-start gap-3.5 rounded-xl border border-amber-200/80 bg-[#FEF9EC] px-4 py-4">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100/80 text-amber-800">
                <AlertTriangleIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                    {cluster.title}
                  </h2>
                  {cluster.severity && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
                      Severity: {cluster.severity}
                    </span>
                  )}
                </div>
                {cluster.description && (
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {cluster.description}
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="min-w-0 space-y-5 lg:col-span-2">
              <AffectedAssignmentsCard
                assignments={affectedAssignments}
                onInspect={setInspectedAssignment}
              />

              {detectionReason && (
                <Card>
                  <CardHeader title="Why this was detected" />
                  <p className="text-xs leading-relaxed text-slate-600">
                    {detectionReason}
                  </p>
                </Card>
              )}
            </div>

            <div className="min-w-0">
              <SuggestedStepsCard
                steps={suggestedSteps}
                onRequestExtension={() => onNavigate("tickets")}
              />
            </div>
          </div>
        </>
      )}

      <AssignmentDetailModal
        assignment={inspectedAssignment}
        onClose={() => setInspectedAssignment(null)}
      />
    </div>
  );
}
