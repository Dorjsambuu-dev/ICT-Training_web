import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, posts } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Блог",
  description: "Карьер, технологи, сургалтын талаарх нийтлэлүүд.",
};

export default function BlogsPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="container-page py-14">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Блог</h1>
      <p className="mt-3 text-slate-600">Мэдээ, зөвлөгөө, технологийн нийтлэлүүд.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {sorted.map((p) => (
          <Link
            key={p.slug}
            href={`/blogs/${p.slug}`}
            className="card group p-7 hover:border-brand-400/50"
          >
            <p className="text-xs text-slate-500">
              {p.category} · {formatDate(p.date)}
            </p>
            <h2 className="mt-3 text-xl font-semibold text-slate-900 group-hover:text-brand-400">
              {p.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{p.excerpt}</p>
            <span className="mt-5 inline-block text-sm font-medium text-brand-400">Унших →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
