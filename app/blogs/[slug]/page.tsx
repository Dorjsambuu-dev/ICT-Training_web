import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPost, posts } from "@/data/blogs";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPost(params.slug);
  if (!post) notFound();

  return (
    <article className="container-page max-w-3xl py-14">
      <Link href="/blogs" className="text-sm text-slate-600 hover:text-brand-400">
        ← Блог руу буцах
      </Link>
      <p className="mt-6 text-sm text-slate-500">
        {post.category} · {formatDate(post.date)}
      </p>
      <h1 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
        {post.title}
      </h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-slate-700">
        {post.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </article>
  );
}
