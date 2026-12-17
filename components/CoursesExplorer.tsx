"use client";

import { useMemo, useState } from "react";
import CourseCard from "@/components/CourseCard";
import { categories, courses } from "@/data/courses";

type Sort = "default" | "price-asc" | "price-desc";

export default function CoursesExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("Бүгд");
  const [sort, setSort] = useState<Sort>("default");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = courses.filter(
      (c) =>
        (category === "Бүгд" || c.category === category) &&
        (!q ||
          c.title.toLowerCase().includes(q) ||
          c.summary.toLowerCase().includes(q)),
    );
    if (sort === "price-asc")
      list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc")
      list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [query, category, sort]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <input
          type="search"
          className="input md:max-w-sm"
          placeholder="Сургалт хайх..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Сургалт хайх"
        />
        <select
          className="input md:w-56"
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          aria-label="Эрэмбэлэх"
        >
          <option value="default">Анхдагч эрэмбэ</option>
          <option value="price-asc">Үнэ: багаас их</option>
          <option value="price-desc">Үнэ: ихээс бага</option>
        </select>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              category === c
                ? "border-brand-400 bg-brand-500/15 text-brand-400"
                : "border-slate-200 text-slate-700 hover:border-slate-400"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-slate-500">
        {filtered.length} сургалт олдлоо
      </p>

      {filtered.length === 0 ? (
        <div className="card mt-6 p-10 text-center text-slate-600">
          Таны хайлтад тохирох сургалт олдсонгүй.
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
      )}
    </div>
  );
}
