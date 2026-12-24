import { Avatar } from "../ui/Avatar";
import { ChevronDownIcon, MenuIcon } from "../ui/Icons";

export function TopBar({ breadcrumb, student, onOpenSidebar }) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="inline-flex shrink-0 items-center justify-center rounded-lg border border-slate-200 p-1.5 text-slate-600 transition-colors hover:bg-slate-50 lg:hidden"
          aria-label="Open navigation"
        >
          <MenuIcon className="h-4 w-4" />
        </button>

        <p className="truncate text-xs font-medium text-slate-500">
          Student <span className="mx-1 text-slate-300">/</span>{" "}
          <span className="text-slate-700">{breadcrumb}</span>
        </p>
      </div>

      <button
        type="button"
        className="flex shrink-0 items-center gap-2 rounded-lg px-1.5 py-1 text-left transition-colors hover:bg-slate-50 sm:gap-2.5 sm:px-2"
      >
        <Avatar initials={student?.initials || "ST"} size="sm" />
        <div className="hidden leading-tight sm:block">
          <p className="text-xs font-semibold text-slate-900">
            {student?.name || "Student"}
          </p>
          {(student?.role || student?.program) && (
            <p className="text-[11px] text-slate-500">
              {[student?.role, student?.program].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
        <ChevronDownIcon className="h-3.5 w-3.5 text-slate-400" />
      </button>
    </header>
  );
}
