import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { blogPosts } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights on medical tourism, scholarships, education mobility, and social impact leadership.",
  openGraph: {
    title: "Foundation Blog | Amaravati Foundation",
    description: "Premium insights on healthcare access and global education pathways.",
  },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Ideas, Guidance, and Perspectives on Access-Driven Impact"
        description="Practical insights for students, patients, partners, and philanthropic leaders."
      />
      <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article key={post.title} className="rounded-3xl border border-slate-200 bg-white p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C9A227]">{post.category}</p>
              <h2 className="mt-3 font-serif text-3xl text-[#0B1F3A]">{post.title}</h2>
              <p className="mt-3 text-slate-600">{post.excerpt}</p>
              <p className="mt-6 text-sm text-slate-500">{post.date}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
