import { useEffect, useState } from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { TopBar } from "./components/layout/TopBar";
import { Button } from "./components/ui/Button";
import { Card } from "./components/ui/Card";
import { NAV_ITEMS } from "./constants/navigation";
import { AssignmentsPage } from "./pages/AssignmentsPage";
import { CalendarPage } from "./pages/CalendarPage";
import { CoursesPage } from "./pages/CoursesPage";
import { DashboardPage } from "./pages/DashboardPage";
import { DeadlineWarningsPage } from "./pages/DeadlineWarningsPage";
import { fetchStudentDashboard } from "./services/api";

function App() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetchStudentDashboard(controller.signal)
      .then((data) => {
        setDashboardData(data);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setDashboardData(null);
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const activeItem = NAV_ITEMS.find((item) => item.id === activeNav);
  const breadcrumb =
    activeNav === "settings"
      ? "Profile and settings"
      : activeItem?.label || "Dashboard";

  const student = dashboardData?.student || null;

  return (
    <div className="flex min-h-screen overflow-x-clip bg-[#f8fafc] text-slate-900">
      <Sidebar
        navItems={NAV_ITEMS}
        activeItem={activeNav}
        onSelectItem={setActiveNav}
        student={student}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          breadcrumb={breadcrumb}
          student={student}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activeNav === "dashboard" ? (
            <DashboardPage
              data={dashboardData}
              loading={loading}
              onNavigate={setActiveNav}
            />
          ) : activeNav === "courses" ? (
            <CoursesPage student={student} />
          ) : activeNav === "assignments" ? (
            <AssignmentsPage
              courseCount={dashboardData?.stats?.enrolledCourses}
              onNavigate={setActiveNav}
            />
          ) : activeNav === "calendar" ? (
            <CalendarPage />
          ) : activeNav === "warnings" ? (
            <DeadlineWarningsPage onNavigate={setActiveNav} />
          ) : (
            <div className="mx-auto max-w-6xl">
              <Card>
                <h1 className="text-lg font-semibold text-slate-900">
                  {breadcrumb}
                </h1>
                <Button
                  variant="primary"
                  onClick={() => setActiveNav("dashboard")}
                  className="mt-4"
                >
                  Back to Dashboard
                </Button>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
