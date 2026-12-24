import { NavIcon } from "./Icons";

export function StatCard({ label, value, footer, icon = "dashboard" }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-150 hover:border-slate-300/80 hover:shadow-[0_2px_8px_rgba(15,23,42,0.04)] sm:p-4">
      <div className="flex items-center gap-2 sm:gap-2.5">
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-900">
          <NavIcon name={icon} className="h-3.5 w-3.5" />
        </span>
        <span className="truncate text-xs font-medium text-slate-500">
          {label}
        </span>
      </div>
      <div className="mt-2.5 text-xl font-bold tracking-tight text-slate-900 sm:mt-3 sm:text-2xl">
        {value}
      </div>
      <p className="mt-1 truncate text-xs text-slate-500 sm:mt-1.5">{footer}</p>
    </div>
  );
}
