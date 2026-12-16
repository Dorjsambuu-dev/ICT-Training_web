import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-32 text-center">
      <p className="text-6xl font-extrabold text-brand-400">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">Хуудас олдсонгүй</h1>
      <p className="mt-2 text-slate-600">Таны хайсан хуудас байхгүй эсвэл зөөгдсөн байна.</p>
      <Link href="/" className="btn-primary mt-8">
        Нүүр хуудас руу буцах
      </Link>
    </div>
  );
}
