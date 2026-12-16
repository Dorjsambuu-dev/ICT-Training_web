import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import CountUp from "@/components/CountUp";
import Faq from "@/components/Faq";
import { courses } from "@/data/courses";
import { posts, formatDate } from "@/data/blogs";
import { faqs, partners, reviews, site, stats } from "@/data/site";

export default function HomePage() {
  const featured = courses.slice(0, 3);
  const latest = posts.slice(0, 3);
  const marquee = [...partners, ...partners];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_70%_0%,rgba(0,39,102,0.07),transparent),radial-gradient(40%_40%_at_10%_20%,rgba(26,134,250,0.06),transparent)]"
        />
        <div className="container-page py-20 sm:py-28">
          <p className="animate-fadeUp text-sm font-medium uppercase tracking-widest text-brand-400">
            {site.tagline}
          </p>
          <h1 className="animate-fadeUp mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl [animation-delay:80ms]">
            Мэргэжлийн <span className="text-gradient">IT инженер</span> болох
            замаа бидэнтэй хамт эхлүүл
          </h1>
          <p className="animate-fadeUp mt-6 max-w-2xl text-lg text-slate-600 [animation-delay:160ms]">
            {site.description} Бодит лаборатори, туршлагатай багш, төгсөлтийн төсөл.
          </p>
          <div className="animate-fadeUp mt-9 flex flex-wrap gap-3 [animation-delay:240ms]">
            <Link href="/courses" className="btn-primary">
              Бүх сургалтыг үзэх
            </Link>
            <Link href="/contact" className="btn-ghost">
              Зөвлөгөө авах
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container-page">
        <div className="card grid grid-cols-2 gap-4 p-6 sm:grid-cols-4 sm:p-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-gradient text-3xl font-extrabold sm:text-4xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-sm text-slate-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured courses */}
      <section className="container-page mt-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="section-title">Онцлох сургалтууд</h2>
          <Link href="/courses" className="text-sm font-medium text-brand-400 hover:underline">
            Бүгдийг харах →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featured.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="container-page mt-24">
        <h2 className="section-title">Яагаад бид вэ?</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ["Практик лаборатори", "Сургалтын цагийн 70 хүртэлх хувийг бодит лабораторийн даалгавар эзэлнэ."],
            ["Салбарын багш нар", "Мэргэжлээрээ ажиллаж буй инженерүүд өөрсдийн туршлагаас хуваалцана."],
            ["Төгсөлтийн төсөл", "Сургалт бүрийн төгсгөлд портфолиод оруулах боломжтой төсөл гүйцэтгэнэ."],
          ].map(([title, text]) => (
            <div key={title} className="card p-6">
              <h3 className="font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Partners marquee */}
      <section className="mt-24">
        <p className="text-center text-sm uppercase tracking-widest text-slate-500">
          Хамтрагч байгууллагууд
        </p>
        <div className="relative mt-6 overflow-hidden border-y border-slate-100 py-6 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
          <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
            {marquee.map((p, i) => (
              <span key={`${p}-${i}`} className="text-xl font-semibold text-slate-500">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-page mt-24">
        <h2 className="section-title">Суралцагчдын сэтгэгдэл</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="card flex h-full flex-col p-6">
              <blockquote className="flex-1 text-sm leading-relaxed text-slate-700">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-5 border-t border-slate-200 pt-4">
                <p className="font-medium text-slate-900">{r.name}</p>
                <p className="text-xs text-slate-500">{r.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Blog */}
      <section className="container-page mt-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="section-title">Блог</h2>
          <Link href="/blogs" className="text-sm font-medium text-brand-400 hover:underline">
            Бүгдийг харах →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {latest.map((p) => (
            <Link
              key={p.slug}
              href={`/blogs/${p.slug}`}
              className="card group p-6 hover:border-brand-400/50"
            >
              <p className="text-xs text-slate-500">
                {p.category} · {formatDate(p.date)}
              </p>
              <h3 className="mt-3 font-semibold text-slate-900 group-hover:text-brand-400">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page mt-24 max-w-3xl">
        <h2 className="section-title">Түгээмэл асуултууд</h2>
        <div className="mt-8">
          <Faq items={faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="container-page mt-24">
        <div className="card card-dark !rounded-3xl p-10 text-center sm:p-14">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Өнөөдөр эхлэхэд бэлэн үү?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">
            Сургалтад бүртгүүлж, мэргэжлийн замналаа тодорхойл.
          </p>
          <Link href="/contact" className="btn-light mt-7">
            Бүртгүүлэх
          </Link>
        </div>
      </section>
    </>
  );
}
