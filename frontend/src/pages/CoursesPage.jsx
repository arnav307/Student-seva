import { useEffect, useMemo, useState } from "react";
import { CourseCard } from "../components/courses/CourseCard";
import { CourseDetailModal } from "../components/courses/CourseDetailModal";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { CheckIcon, SearchIcon } from "../components/ui/Icons";
import { fetchStudentCourses } from "../services/api";

const ALL_CATEGORY = "All courses";

export function CoursesPage({ student }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORY);
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchStudentCourses(controller.signal)
      .then((data) => {
        setCourses(Array.isArray(data) ? data : data?.courses || []);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setCourses([]);
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(courses.map((course) => course.category).filter(Boolean))
    );
    return [ALL_CATEGORY, ...unique];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesCategory =
        selectedCategory === ALL_CATEGORY ||
        course.category === selectedCategory;
      const matchesQuery =
        !query ||
        course.code?.toLowerCase().includes(query) ||
        course.title?.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [courses, searchQuery, selectedCategory]);

  const subtitle = [student?.semesterLabel, student?.program]
    .filter(Boolean)
    .join(" · ");

  const hasActiveFilter =
    searchQuery.trim() !== "" || selectedCategory !== ALL_CATEGORY;

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* Page header */}
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          My courses
        </h1>
        {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
      </div>

      {/* Search and category filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-xs">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by course code or title"
            aria-label="Search by course code or title"
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3.5 pl-9 text-xs text-slate-900 placeholder:text-slate-400 shadow-xs transition-all focus:border-[#14234B] focus:ring-2 focus:ring-indigo-100 focus:outline-none"
          />
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter courses by category"
        >
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14234B] ${
                  isSelected
                    ? "bg-[#14234B] text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {isSelected && <CheckIcon className="h-3.5 w-3.5" />}
                <span>{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Course cards grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <Card key={item} className="animate-pulse space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-5 w-20 rounded-full bg-slate-100" />
                <div className="h-4 w-16 rounded bg-slate-100" />
              </div>
              <div className="h-5 w-3/4 rounded bg-slate-100" />
              <div className="space-y-2 pt-1">
                <div className="h-3.5 w-1/2 rounded bg-slate-100" />
                <div className="h-3.5 w-2/3 rounded bg-slate-100" />
                <div className="h-3.5 w-1/3 rounded bg-slate-100" />
              </div>
            </Card>
          ))}
        </div>
      ) : filteredCourses.length === 0 ? (
        <Card className="py-10 text-center">
          <p className="text-sm font-medium text-slate-900">
            {hasActiveFilter
              ? "No courses match your search or filter."
              : "No enrolled courses found."}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {hasActiveFilter
              ? "Try adjusting your search query or selecting another category."
              : "Enrolled courses for the current semester will appear here."}
          </p>
          {hasActiveFilter && (
            <Button
              variant="secondary"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory(ALL_CATEGORY);
              }}
              className="mt-4"
            >
              Reset filters
            </Button>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id || course.code}
              course={course}
              onViewCourse={setSelectedCourse}
            />
          ))}
        </div>
      )}

      <CourseDetailModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
}
