import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { LinkButton } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { educationPrograms } from "@/data/site";

export const metadata: Metadata = {
  title: "Education Programs",
  description:
    "Explore scholarships, mobility support, career guidance, and international education pathways by Amaravati Foundation.",
  openGraph: {
    title: "Education Programs | Amaravati Foundation",
    description: "Premium student mobility and scholarship ecosystem for global opportunities.",
  },
};

export default function EducationProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Education Programs"
        title="Global Education Support Designed Around Each Student Journey"
        description="From scholarship strategy to admissions and international mobility, we build pathways that unlock lifelong progress."
      />
      <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
        <SectionHeading
          eyebrow="Core Initiatives"
          title="Programs that move learners from potential to placement."
          description="Tailored support for students, families, and institutions."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {educationPrograms.map((program) => (
            <article key={program.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <program.icon className="mb-4 size-8 text-[#1D4ED8]" />
              <h3 className="text-2xl font-semibold text-[#0B1F3A]">{program.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{program.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-3xl border border-blue-100 bg-blue-50 p-8">
          <h3 className="font-serif text-3xl text-[#0B1F3A]">Ready for a personalized education roadmap?</h3>
          <p className="mt-3 max-w-3xl text-slate-600">
            Speak with our counselors for admissions planning, scholarship mapping, and international transition support.
          </p>
          <div className="mt-6">
            <LinkButton href="/contact">Book Education Consultation</LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
