import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { impactStories } from "@/data/site";

export const metadata: Metadata = {
  title: "Impact Stories",
  description: "Real stories of students, patients, and partners impacted by Amaravati Foundation.",
  openGraph: {
    title: "Impact Stories | Amaravati Foundation",
    description: "Evidence of transformation through education and healthcare support.",
  },
};

export default function ImpactStoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Impact Stories"
        title="Measured Outcomes. Personal Journeys. Lasting Transformation."
        description="Stories that reflect trust, access, and long-term empowerment across borders."
      />
      <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-3">
          {impactStories.map((story) => (
            <article key={story.name} className="rounded-3xl border border-slate-200 bg-white p-8">
              <p className="text-lg text-slate-700">“{story.quote}”</p>
              <p className="mt-6 font-semibold text-[#0B1F3A]">{story.name}</p>
              <p className="text-sm text-slate-500">{story.role}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
