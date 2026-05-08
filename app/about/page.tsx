import type { Metadata } from "next";
import Image from "next/image";

import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn the mission, vision, founding story, and transparency commitments of Amaravati Foundation.",
  openGraph: {
    title: "About Amaravati Foundation",
    description: "Our why, our values, and our measurable roadmap for education and healthcare impact.",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Built to Expand Access, Protect Dignity, and Deliver Measurable Change"
        description="Amaravati Foundation was established to bridge global opportunity gaps in education and healthcare with integrity and empathy."
      />
      <section className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2 lg:px-10">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Mission"
            title="Enable equitable access to world-class education and healthcare pathways."
          />
          <p className="text-slate-600">
            We support students, families, and patients through scholarships, mobility services, healthcare navigation,
            and collaborative community outreach programs.
          </p>
          <SectionHeading
            eyebrow="Vision"
            title="A globally connected world where opportunity and care are never limited by geography."
          />
        </div>
        <div className="relative min-h-96 overflow-hidden rounded-3xl">
          <Image
            src="https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?auto=format&fit=crop&w=1200&q=80"
            alt="Founder speaking with students and healthcare professionals"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto w-full max-w-7xl space-y-8 px-6 lg:px-10">
          <h2 className="font-serif text-3xl text-[#0B1F3A] md:text-5xl">Founder Story & Transparency</h2>
          <p className="max-w-4xl text-slate-600">
            Amaravati Foundation began from witnessing brilliant students and vulnerable patients lose life-changing
            opportunities due to fragmented systems. Our founder envisioned a trust that could unify mentorship, funding,
            institutional networks, and compassionate support at every stage.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            <article className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-semibold text-[#0B1F3A]">Transparency</h3>
              <p className="mt-3 text-sm text-slate-600">Quarterly reporting, impact dashboards, and audited governance.</p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-semibold text-[#0B1F3A]">Future Goals</h3>
              <p className="mt-3 text-sm text-slate-600">Scale to 100 partner hospitals and 50,000 student beneficiaries by 2030.</p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-semibold text-[#0B1F3A]">Governance</h3>
              <p className="mt-3 text-sm text-slate-600">Advisory board with experts in education, medicine, and philanthropy.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
