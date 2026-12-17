import Link from "next/link";
import { Course, formatPrice } from "@/data/courses";

const levelColor: Record<Course["level"], string> = {
  Анхан: "bg-emerald-400/10 text-emerald-700",
  Дунд: "bg-sun-400/10 text-amber-700",
  Ахисан: "bg-fuchsia-400/10 text-fuchsia-700",
};

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="card group flex h-full flex-col p-5 hover:-translate-y-1 hover:border-brand-400/50"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-brand-400">
          {course.category}
        </span>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${levelColor[course.level]}`}
        >
          {course.level}
        </span>
      </div>

      {course.logo && (
        <div className="mt-3 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5">
          <img
            src={course.logo}
            alt=""
            className="h-full w-full object-contain mix-blend-multiply"
          />
        </div>
      )}

      <h3 className="mt-3 line-clamp-2 min-h-[2.75rem] text-base font-semibold leading-snug text-slate-900 group-hover:text-brand-400">
        {course.title}
      </h3>
      <p className="mt-1 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
        {course.summary}
      </p>
      <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-sm">
        <span className="text-slate-600">{course.duration}</span>
        <span className="font-semibold text-slate-900">
          {formatPrice(course.price)}
        </span>
      </div>
    </Link>
  );
}
