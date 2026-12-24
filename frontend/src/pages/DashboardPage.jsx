import { AnnouncementsCard } from "../components/dashboard/AnnouncementsCard";
import { DeadlinesCard } from "../components/dashboard/DeadlinesCard";
import { NextAppointmentCard } from "../components/dashboard/NextAppointmentCard";
import { RecentActivityCard } from "../components/dashboard/RecentActivityCard";
import { SupportTicketsCard } from "../components/dashboard/SupportTicketsCard";
import { UpcomingEventsCard } from "../components/dashboard/UpcomingEventsCard";
import { AlertBanner } from "../components/ui/AlertBanner";
import { Button } from "../components/ui/Button";
import { StatCard } from "../components/ui/StatCard";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function formatCurrentDate() {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

export function DashboardPage({ data, loading, onNavigate }) {
  const firstName = data?.student?.name?.split(" ")[0];
  const greeting = firstName ? `${getGreeting()}, ${firstName}` : getGreeting();
  const subtitle = data?.student?.semesterLabel
    ? `${formatCurrentDate()} · ${data.student.semesterLabel}`
    : formatCurrentDate();

  const stats = [
    {
      id: "courses",
      label: "Enrolled courses",
      value: data?.stats?.enrolledCourses ?? (loading ? "—" : "0"),
      footer: data?.stats?.coursesFooter ?? "No active courses",
      icon: "dashboard",
    },
    {
      id: "due",
      label: "Due this week",
      value: data?.stats?.dueThisWeek ?? (loading ? "—" : "0"),
      footer: data?.stats?.dueFooter ?? "No upcoming deadlines",
      icon: "dashboard",
    },
    {
      id: "tickets",
      label: "Open tickets",
      value: data?.stats?.openTickets ?? (loading ? "—" : "0"),
      footer: data?.stats?.ticketsFooter ?? "No open tickets",
      icon: "dashboard",
    },
    {
      id: "appointments",
      label: "Appointments",
      value: data?.stats?.appointments ?? (loading ? "—" : "0"),
      footer: data?.stats?.appointmentsFooter ?? "No scheduled appointments",
      icon: "dashboard",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {greeting}
          </h1>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
          <Button variant="secondary" onClick={() => onNavigate("calendar")}>
            View calendar
          </Button>
          <Button variant="primary" onClick={() => onNavigate("tickets")}>
            New support ticket
          </Button>
        </div>
      </div>

      {data?.warning && (
        <AlertBanner
          title={data.warning.title}
          description={data.warning.description}
          actionLabel={data.warning.actionLabel}
          onAction={() => onNavigate("warnings")}
        />
      )}

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            footer={stat.footer}
            icon={stat.icon}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="min-w-0 space-y-5 lg:col-span-2">
          <DeadlinesCard
            deadlines={data?.deadlines || []}
            onViewAll={() => onNavigate("assignments")}
          />
          <SupportTicketsCard
            tickets={data?.tickets || []}
            onViewAll={() => onNavigate("tickets")}
          />
          <RecentActivityCard activities={data?.activities || []} />
        </div>

        <div className="min-w-0 space-y-5">
          <NextAppointmentCard
            appointment={data?.nextAppointment || null}
            onViewQueue={() => onNavigate("appointments")}
          />
          <AnnouncementsCard
            announcements={data?.announcements || []}
            onViewAll={() => onNavigate("announcements")}
          />
          <UpcomingEventsCard
            events={data?.events || []}
            onViewAll={() => onNavigate("calendar")}
          />
        </div>
      </div>
    </div>
  );
}
