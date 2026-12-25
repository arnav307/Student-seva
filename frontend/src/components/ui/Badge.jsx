const VARIANT_STYLES = {
  danger: {
    pill: "bg-red-50 text-red-700 ring-red-100",
    dot: "bg-red-500",
  },
  warning: {
    pill: "bg-amber-50 text-amber-800 ring-amber-100",
    dot: "bg-amber-500",
  },
  info: {
    pill: "bg-indigo-50 text-indigo-700 ring-indigo-100",
    dot: "bg-indigo-600",
  },
  success: {
    pill: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    dot: "bg-emerald-500",
  },
  neutral: {
    pill: "bg-slate-100 text-slate-600 ring-slate-200/70",
    dot: "bg-slate-500",
  },
};

export function Badge({ children, variant = "neutral", className = "" }) {
  const style = VARIANT_STYLES[variant] || VARIANT_STYLES.neutral;

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${style.pill} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {children}
    </span>
  );
}
