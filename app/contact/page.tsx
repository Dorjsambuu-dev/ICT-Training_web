import type { Metadata } from "next";
import RegisterForm from "@/components/RegisterForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Холбоо барих",
  description: "Сургалтад бүртгүүлэх, асуулт асуух.",
};

export default function ContactPage() {
  return (
    <div className="container-page py-14">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Холбоо барих</h1>
      <p className="mt-3 text-slate-600">Бүртгэлээ илгээнэ үү, бид тантай эргэн холбогдоно.</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <RegisterForm />
        <div className="card h-fit space-y-5 p-6 text-sm">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500">Утас</p>
            <p className="mt-1 text-slate-900">{site.phone}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500">И-мэйл</p>
            <p className="mt-1 text-slate-900">{site.email}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500">Хаяг</p>
            <p className="mt-1 text-slate-900">{site.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
