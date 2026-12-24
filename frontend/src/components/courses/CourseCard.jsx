import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { ClockIcon, MapPinIcon, UserIcon } from "../ui/Icons";

export function CourseCard({ course, onViewCourse }) {
  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2">
          <Badge variant="info">{course.code}</Badge>
          {course.credits != null && (
            <span className="text-xs font-medium text-slate-500">
              {course.credits} credits
            </span>
          )}
        </div>

        <h2 className="mt-3.5 text-[15px] font-semibold tracking-tight text-slate-900">
          {course.title}
        </h2>

        <div className="mt-3 space-y-2 text-xs text-slate-500">
          {course.instructor && (
            <div className="flex items-center gap-2">
              <UserIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span className="truncate">{course.instructor}</span>
            </div>
          )}
          {course.schedule && (
            <div className="flex items-center gap-2">
              <ClockIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span className="truncate">{course.schedule}</span>
            </div>
          )}
          {course.location && (
            <div className="flex items-center gap-2">
              <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span className="truncate">{course.location}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 pt-1">
        <button
          type="button"
          onClick={() => onViewCourse(course)}
          className="rounded-md text-xs font-semibold text-[#14234B] transition-colors hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14234B]"
        >
          View course
        </button>
      </div>
    </Card>
  );
}
