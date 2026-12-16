"use client";

import { FormEvent, useState } from "react";
import { courses } from "@/data/courses";

type Status = "idle" | "loading" | "success" | "error";

export default function RegisterForm({
  defaultCourse = "",
}: {
  defaultCourse?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Алдаа гарлаа");
      setStatus("success");
      setMessage(
        "Бүртгэл амжилттай илгээгдлээ. Бид тантай удахгүй холбогдоно.",
      );
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Алдаа гарлаа");
    }
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block text-slate-700">Нэр</span>
          <input
            name="name"
            required
            minLength={2}
            className="input"
            placeholder="Таны нэр"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-slate-700">Утасны дугаар</span>
          <input
            name="phone"
            required
            inputMode="tel"
            className="input"
            placeholder="99xx xxxx"
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block text-slate-700">Байгууллага</span>
        <input
          name="organization"
          className="input"
          placeholder="Ажиллаж буй байгууллага (заавал биш)"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-slate-700">И-мэйл</span>
        <input
          name="email"
          type="email"
          required
          className="input"
          placeholder="name@example.com"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-slate-700">Сургалт</span>
        <select name="course" className="input" defaultValue={defaultCourse}>
          <option value="">Сонгоно уу</option>
          {courses.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.title}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-slate-700">Нэмэлт мэдээлэл</span>
        <textarea
          name="message"
          rows={4}
          className="input"
          placeholder="Асуух зүйл, хүсэлт..."
        />
      </label>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary w-full disabled:opacity-60"
      >
        {status === "loading" ? "Илгээж байна..." : "Бүртгэл илгээх"}
      </button>

      {message && (
        <p
          role="status"
          className={`text-sm ${status === "success" ? "text-emerald-600" : "text-red-600"}`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
