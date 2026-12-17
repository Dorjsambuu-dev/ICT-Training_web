import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RegisterForm from "@/components/RegisterForm";
import { courses, formatPrice, getCourse } from "@/data/courses";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const course = getCourse(params.slug);
  if (!course) return {};
  return { title: course.title, description: course.summary };
}

export default function CourseDetailPage({ params }: Props) {
  const course = getCourse(params.slug);
  if (!course) notFound();

  return (
    <div className="container-page py-14">
      <Link
        href="/courses"
        className="text-sm text-slate-600 hover:text-brand-400"
      >
        ← Бүх сургалт
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            {course.logo && (
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-slate-200 bg-white p-3">
                <img
                  src={course.logo}
                  alt={`${course.title} лого`}
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </div>
            )}
            <div>
              <p className="text-sm font-medium text-brand-400">
                {course.category}
              </p>
              <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {course.title}
              </h1>
            </div>
          </div>
          <p className="mt-6 text-slate-700">{course.description}</p>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ["Түвшин", course.level],
              ["Үргэлжлэх хугацаа", course.duration],
              ["Багш", course.instructor],
              ["Үнэ", formatPrice(course.price)],
            ].map(([k, v]) => (
              <div key={k} className="card p-4">
                <dt className="text-xs text-slate-500">{k}</dt>
                <dd className="mt-1 font-semibold text-slate-900">{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-12 text-xl font-bold text-slate-900">
            Юу сурах вэ?
          </h2>
          <ul className="mt-4 space-y-3">
            {course.outcomes.map((o) => (
              <li key={o} className="flex gap-3 text-slate-700">
                <span className="mt-1 text-brand-400">✓</span>
                <span>{o}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-xl font-bold text-slate-900">Хөтөлбөр</h2>
          <div className="mt-4 space-y-3">
            {course.syllabus.map((s, i) => (
              <details key={s.title} className="card group p-5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-slate-900">
                  <span>
                    <span className="mr-3 text-brand-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.title}
                  </span>
                  <span
                    className="text-brand-400 transition group-open:rotate-45"
                    aria-hidden
                  >
                    +
                  </span>
                </summary>
                <ul className="mt-3 list-disc space-y-1 pl-9 text-sm text-slate-600">
                  {s.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Бүртгүүлэх</h2>
          <RegisterForm defaultCourse={course.slug} />
        </aside>
      </div>
    </div>
  );
}
