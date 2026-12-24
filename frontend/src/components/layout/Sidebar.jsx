import { useEffect } from "react";
import { Avatar } from "../ui/Avatar";
import {
  CloseIcon,
  GraduationCapIcon,
  LogOutIcon,
  NavIcon,
  SlidersIcon,
} from "../ui/Icons";

export function Sidebar({
  navItems,
  activeItem,
  onSelectItem,
  student,
  isOpen,
  onClose,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-[1px] transition-opacity lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-dvh w-64 shrink-0 flex-col border-r border-slate-200 bg-white transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:translate-x-0 ${
          isOpen
            ? "translate-x-0 shadow-xl lg:shadow-none"
            : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#14234B] text-white">
              <GraduationCapIcon className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-slate-900">
                Student-Seva
              </p>
              <p className="text-[11px] text-slate-500">
                {student?.role || "Student"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 lg:hidden"
            aria-label="Close navigation"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <nav
          className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2"
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const isActive = item.id === activeItem;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectItem(item.id);
                  onClose();
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14234B] ${
                  isActive
                    ? "bg-indigo-50/90 text-[#14234B]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <NavIcon
                  name={item.icon}
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-[#14234B]" : "text-slate-400"
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 px-3 py-3">
          <div className="mb-2 flex items-center gap-2.5 px-2 py-1.5">
            <Avatar initials={student?.initials || "ST"} size="sm" />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-xs font-semibold text-slate-900">
                {student?.name || "Student"}
              </p>
              <p className="text-[11px] text-slate-500">
                {student?.role || "Student"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onSelectItem("settings");
              onClose();
            }}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            <SlidersIcon className="h-4 w-4 text-slate-400" />
            <span>Profile and settings</span>
          </button>

          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            <LogOutIcon className="h-4 w-4 text-slate-400" />
            <span>Log out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
