import Link from "next/link";
import { nav, site } from "@/data/site";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-ink-900">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Logo className="text-slate-900" size={32} />
          <p className="mt-3 max-w-xs text-sm text-slate-600">
            {site.description}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-700">
            Цэс
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-slate-600 hover:text-brand-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-700">
            Холбоо барих
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>{site.phone}</li>
            <li>{site.email}</li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {site.name}. Бүх эрх хуулиар хамгаалагдсан.
      </div>
    </footer>
  );
}
