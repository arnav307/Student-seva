const BUTTON_VARIANTS = {
  primary:
    "bg-[#14234B] text-white shadow-xs hover:bg-[#1c2f63] active:scale-[0.99]",
  secondary:
    "border border-slate-200 bg-white text-slate-800 shadow-xs hover:bg-slate-50 active:scale-[0.99]",
};

export function Button({
  children,
  variant = "secondary",
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14234B] ${BUTTON_VARIANTS[variant] || BUTTON_VARIANTS.secondary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
