import { Button } from "./Button";
import { AlertTriangleIcon } from "./Icons";

export function AlertBanner({ title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-xl border border-amber-200/80 bg-[#FEF9EC] px-4 py-3.5 sm:flex-row sm:items-center">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100/80 text-amber-800">
          <AlertTriangleIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          <p className="mt-0.5 text-xs text-slate-600">{description}</p>
        </div>
      </div>

      {actionLabel && (
        <Button
          variant="secondary"
          onClick={onAction}
          className="w-full shrink-0 sm:w-auto"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
