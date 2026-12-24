export function Card({ children, className = "" }) {
  return (
    <section
      className={`rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-shadow duration-150 hover:shadow-[0_2px_8px_rgba(15,23,42,0.04)] sm:p-5 ${className}`}
    >
      {children}
    </section>
  );
}

export function CardHeader({ title, actionLabel, onAction }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-[15px] font-semibold tracking-tight text-slate-900">
        {title}
      </h2>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="rounded-md px-1.5 py-0.5 text-xs font-semibold text-indigo-900 transition-colors hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14234B]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
