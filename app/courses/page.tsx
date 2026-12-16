import type { Metadata } from "next";
import CoursesExplorer from "@/components/CoursesExplorer";

export const metadata: Metadata = {
  title: "Сургалтууд",
  description: "Сүлжээ, аюулгүй байдал, хөгжүүлэлт, дата, DevOps чиглэлийн сургалтууд.",
};

export default function CoursesPage() {
  return (
    <div className="container-page py-14">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Сургалтууд</h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Өөрт тохирох сургалтаа чиглэл, түвшин, үнээр нь хайж олоорой.
      </p>
      <div className="mt-10">
        <CoursesExplorer />
      </div>
    </div>
  );
}
