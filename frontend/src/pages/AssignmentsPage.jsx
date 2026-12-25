import { useEffect, useMemo, useState } from "react";
import { AssignmentDetailModal } from "../components/assignments/AssignmentDetailModal";
import { AssignmentsTable } from "../components/assignments/AssignmentsTable";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { CheckIcon, SearchIcon } from "../components/ui/Icons";
import { Pagination } from "../components/ui/Pagination";
import { fetchStudentAssignments } from "../services/api";

const STATUS_FILTERS = [
  "All",
  "Not submitted",
  "Draft",
  "Submitted",
  "Graded",
];

const PAGE_SIZE = 6;

export function AssignmentsPage({ courseCount, onNavigate }) {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchStudentAssignments(controller.signal)
      .then((data) => {
        setAssignments(
          Array.isArray(data) ? data : data?.assignments || []
        );
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setAssignments([]);
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const filteredAssignments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return assignments.filter((item) => {
      const statusText = (item.status || "").toLowerCase();
      const matchesStatus =
        selectedStatus === "All" ||
        statusText.includes(selectedStatus.toLowerCase());
      const matchesQuery =
        !query ||
        item.title?.toLowerCase().includes(query) ||
        item.courseCode?.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [assignments, searchQuery, selectedStatus]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAssignments.length / PAGE_SIZE)
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedAssignments = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredAssignments.slice(start, start + PAGE_SIZE);
  }, [filteredAssignments, safePage]);

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const hasActiveFilter =
    searchQuery.trim() !== "" || selectedStatus !== "All";

  const subtitle =
    courseCount != null
      ? `All coursework across your ${courseCount} enrolled courses`
      : "All coursework across your enrolled courses";

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* Header row */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Assignments
          </h1>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>

        <Button
          variant="secondary"
          onClick={() => onNavigate("calendar")}
          className="self-start sm:self-center"
        >
          Calendar view
        </Button>
      </div>

      {/* Search & status filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-xs">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search assignments"
            aria-label="Search assignments"
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3.5 pl-9 text-xs text-slate-900 placeholder:text-slate-400 shadow-xs transition-all focus:border-[#14234B] focus:ring-2 focus:ring-indigo-100 focus:outline-none"
          />
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter assignments by status"
        >
          {STATUS_FILTERS.map((status) => {
            const isSelected = selectedStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => handleStatusChange(status)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14234B] ${
                  isSelected
                    ? "bg-[#14234B] text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {isSelected && <CheckIcon className="h-3.5 w-3.5" />}
                <span>{status}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Assignments table / loading / empty state */}
      {loading ? (
        <Card className="animate-pulse space-y-4">
          {[1, 2, 3, 4].map((row) => (
            <div key={row} className="flex items-center justify-between gap-4">
              <div className="h-4 w-1/3 rounded bg-slate-100" />
              <div className="h-4 w-16 rounded bg-slate-100" />
              <div className="h-4 w-24 rounded bg-slate-100" />
              <div className="h-6 w-20 rounded-full bg-slate-100" />
            </div>
          ))}
        </Card>
      ) : filteredAssignments.length === 0 ? (
        <Card className="py-10 text-center">
          <p className="text-sm font-medium text-slate-900">
            {hasActiveFilter
              ? "No assignments match your search or filter."
              : "No assignments found."}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {hasActiveFilter
              ? "Try adjusting your search query or selecting another status."
              : "Coursework and submission deadlines will appear here."}
          </p>
          {hasActiveFilter && (
            <Button
              variant="secondary"
              onClick={() => {
                setSearchQuery("");
                setSelectedStatus("All");
                setCurrentPage(1);
              }}
              className="mt-4"
            >
              Reset filters
            </Button>
          )}
        </Card>
      ) : (
        <>
          <AssignmentsTable
            assignments={paginatedAssignments}
            onSelectAssignment={setSelectedAssignment}
          />
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      <AssignmentDetailModal
        assignment={selectedAssignment}
        onClose={() => setSelectedAssignment(null)}
      />
    </div>
  );
}
