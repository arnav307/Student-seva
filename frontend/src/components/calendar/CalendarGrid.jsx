const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const PILL_STYLES = {
  danger: "bg-red-50 text-red-700 hover:bg-red-100/80",
  warning: "bg-amber-50 text-amber-800 hover:bg-amber-100/80",
  info: "bg-indigo-50 text-indigo-700 hover:bg-indigo-100/80",
  event: "bg-teal-50 text-teal-700 hover:bg-teal-100/80",
};

function getEventPillStyle(item) {
  if (item.variant && PILL_STYLES[item.variant]) {
    return PILL_STYLES[item.variant];
  }
  if (item.type === "event") return PILL_STYLES.event;
  if (item.type === "assignment") return PILL_STYLES.warning;
  return PILL_STYLES.info;
}

function buildCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells = [];

  for (let i = startOffset - 1; i >= 0; i -= 1) {
    const day = daysInPrevMonth - i;
    const dateObj = new Date(year, month - 1, day);
    cells.push({
      key: `prev-${day}`,
      day,
      isoDate: formatIsoDate(dateObj),
      inCurrentMonth: false,
    });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateObj = new Date(year, month, day);
    cells.push({
      key: `curr-${day}`,
      day,
      isoDate: formatIsoDate(dateObj),
      inCurrentMonth: true,
    });
  }

  const remainder = cells.length % 7;
  if (remainder !== 0) {
    const needed = 7 - remainder;
    for (let day = 1; day <= needed; day += 1) {
      const dateObj = new Date(year, month + 1, day);
      cells.push({
        key: `next-${day}`,
        day,
        isoDate: formatIsoDate(dateObj),
        inCurrentMonth: false,
      });
    }
  }

  return cells;
}

function formatIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function CalendarGrid({ year, month, events = [], onSelectEvent }) {
  const cells = buildCalendarDays(year, month);
  const todayIso = formatIsoDate(new Date());

  const eventsByDate = events.reduce((acc, item) => {
    if (!item.date) return acc;
    const key = item.date.slice(0, 10);
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  const currentMonthEvents = events.filter((item) => {
    if (!item.date) return false;
    const prefix = `${year}-${String(month + 1).padStart(2, "0")}`;
    return item.date.startsWith(prefix);
  });

  return (
    <>
      {/* Desktop & tablet 7-column month grid */}
      <div className="hidden overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:block">
        <div className="grid grid-cols-7 border-b border-slate-200/80 bg-slate-50/70">
          {WEEKDAYS.map((dayName) => (
            <div
              key={dayName}
              className="px-3 py-2.5 text-xs font-medium text-slate-500"
            >
              {dayName}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {cells.map((cell) => {
            const isToday = cell.isoDate === todayIso;
            const dayEvents = eventsByDate[cell.isoDate] || [];

            return (
              <div
                key={cell.key}
                className={`min-h-[96px] border-r border-b border-slate-100 p-2 last:border-r-0 [&:nth-child(7n)]:border-r-0 ${
                  cell.inCurrentMonth ? "bg-white" : "bg-slate-50/50"
                }`}
              >
                <div className="mb-1.5 flex items-center justify-start">
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                      isToday
                        ? "bg-[#14234B] font-semibold text-white"
                        : cell.inCurrentMonth
                        ? "text-slate-700"
                        : "text-slate-400"
                    }`}
                  >
                    {cell.day}
                  </span>
                </div>

                <div className="space-y-1">
                  {dayEvents.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectEvent(item)}
                      className={`block w-full truncate rounded-md px-2 py-1 text-left text-[11px] font-medium transition-colors ${getEventPillStyle(
                        item
                      )}`}
                      title={item.title}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile agenda list */}
      <div className="space-y-2.5 sm:hidden">
        {currentMonthEvents.length === 0 ? (
          <div className="rounded-xl border border-slate-200/90 bg-white p-6 text-center text-xs text-slate-500">
            No scheduled items for this month.
          </div>
        ) : (
          currentMonthEvents.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectEvent(item)}
              className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white p-3.5 text-left shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors hover:bg-slate-50"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-900">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {[item.date, item.time].filter(Boolean).join(" · ")}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-medium ${getEventPillStyle(
                  item
                )}`}
              >
                {item.type || "Item"}
              </span>
            </button>
          ))
        )}
      </div>
    </>
  );
}
