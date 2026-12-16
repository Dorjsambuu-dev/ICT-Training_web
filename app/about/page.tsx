import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Бидний тухай",
  description: site.description,
};

const values = [
  ["Практик", "Онолыг бодит даалгавартай хослуулж, хийж сурахад түлхүү анхаарна."],
  ["Чанар", "Сургалтын агуулгыг салбарын хэрэгцээнд нийцүүлэн тогтмол шинэчилнэ."],
  ["Тууштай дэмжлэг", "Төгсөгчдөө карьерийн замд нь дэмжиж, холбоотой байна."],
];

export default function AboutPage() {
  return (
    <div className="container-page max-w-4xl py-14">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Бидний тухай</h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-700">
        {site.name} нь Монголын залуучууд, мэргэжилтнүүдийг дэлхийн түвшний технологийн
        мэдлэг, ур чадвараар хангах зорилготой сургалтын төв юм. Бид суралцагч бүрийн
        хэрэгцээнд тохирсон, практик сургалтыг санал болгодог.
      </p>

      <h2 className="mt-14 text-2xl font-bold text-slate-900">Бидний үнэт зүйлс</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {values.map(([t, d]) => (
          <div key={t} className="card p-6">
            <h3 className="font-semibold text-brand-400">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
          </div>
        ))}
      </div>

      <div className="mt-14">
        <Link href="/contact" className="btn-primary">
          Бидэнтэй холбогдох
        </Link>
      </div>
    </div>
  );
}
