export function Avatar({ initials, size = "md", className = "" }) {
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-9 w-9 text-xs",
    lg: "h-10 w-10 text-sm",
  };

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-900 ${sizes[size]} ${className}`}
    >
      {initials}
    </span>
  );
}
