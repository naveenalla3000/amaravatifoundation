import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  CircleDollarSign,
  Globe2,
  HandHeart,
  Hospital,
  ShieldCheck,
} from "lucide-react";

import {
  educationPrograms,
  impactStories,
  medicalPillars,
  partnerLogos,
  trustMetrics,
  whyDonatePoints,
} from "@/data/site";

import { LinkButton } from "./ui/button";
import { AnimatedCounter } from "./ui/animated-counter";
import { SectionHeading } from "./ui/section-heading";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-[#f4f8ff]">
      <div className="absolute -top-16 right-0 h-80 w-80 rounded-full bg-[#1D4ED8]/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-20 h-96 w-96 rounded-full bg-[#C9A227]/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pb-24 lg:pt-24">
        <div className="space-y-8">
          <p className="inline-flex items-center rounded-full border border-[#1D4ED8]/20 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1D4ED8] shadow-sm">
            Premium Education & Health Trust
          </p>
          <h1 className="max-w-3xl font-serif text-4xl leading-tight text-[#0B1F3A] md:text-6xl">
            Trusted Global Pathways for Education, Healthcare, and Human Dignity
          </h1>
          <p className="max-w-2xl text-lg text-slate-600">
            Amaravati Foundation builds credible bridges between students, patients, institutions, and philanthropists to
            deliver transparent, measurable, and life-changing outcomes.
          </p>
          <div className="flex flex-wrap gap-4">
            <LinkButton href="/donate" className="shadow-premium">
              Donate Now
            </LinkButton>
            <LinkButton
              href="/education-programs"
              variant="ghost"
              className="border-[#1D4ED8]/30 bg-white text-[#1D4ED8] hover:bg-[#1D4ED8]/5"
            >
              Explore Programs
            </LinkButton>
          </div>
          <div className="grid max-w-2xl gap-3 pt-2 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-slate-500">Governance</p>
              <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#0B1F3A]">
                <ShieldCheck className="size-4 text-emerald-600" /> Audited & accountable
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-slate-500">Global Reach</p>
              <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#0B1F3A]">
                <Globe2 className="size-4 text-[#1D4ED8]" /> 28 countries served
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-slate-500">Credibility</p>
              <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#0B1F3A]">
                <BadgeCheck className="size-4 text-[#C9A227]" /> Trusted partners
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative min-h-[480px] overflow-hidden rounded-[2rem] border border-white/70 bg-white p-3 shadow-[0_30px_60px_-30px_rgba(11,31,58,0.45)]">
            <div className="relative h-full min-h-[460px] overflow-hidden rounded-[1.65rem]">
              <Image
                src="https://images.unsplash.com/photo-1580281658223-9b93f18ae9ae?auto=format&fit=crop&w=1200&q=80"
                alt="International patient and student support coordination"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/45 to-transparent p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[#C9A227]">Current Priority Fund</p>
                <p className="mt-2 font-serif text-2xl text-white">Student & Patient Access 2026</p>
                <p className="mt-2 text-sm text-blue-100">Scholarships, treatment navigation, and family recovery support.</p>
              </div>
            </div>
          </div>

          <div className="absolute -left-6 top-8 hidden max-w-[230px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl lg:block">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Impact Assurance</p>
            <p className="mt-2 text-sm font-semibold text-[#0B1F3A]">Quarterly impact reporting with donor-visible outcomes.</p>
          </div>
          <div className="absolute -bottom-6 -right-6 hidden max-w-[240px] rounded-2xl border border-blue-200 bg-[#0B1F3A] p-4 text-white shadow-xl lg:block">
            <p className="text-xs uppercase tracking-[0.16em] text-[#C9A227]">International Desk</p>
            <p className="mt-2 text-sm font-semibold">Medical visas, university onboarding, and multilingual support.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustIndicators() {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 text-center sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        {trustMetrics.map((item) => (
          <article key={item.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <p className="font-serif text-4xl font-bold text-[#0B1F3A]">
              <AnimatedCounter value={item.value} suffix={item.suffix} />
            </p>
            <p className="mt-2 text-sm font-medium text-slate-600">{item.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AboutPreviewSection() {
  return (
    <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-2 lg:px-10">
      <div className="relative min-h-96 overflow-hidden rounded-3xl">
        <Image
          src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80"
          alt="Community outreach and education empowerment"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="space-y-6">
        <SectionHeading
          eyebrow="About Amaravati"
          title="A Foundation Built on Dignity, Mobility, and Shared Opportunity"
          description="We exist to remove systemic barriers for students and patients, creating pathways where potential meets support."
        />
        <p className="text-slate-600">
          Founded with a vision of ethical, measurable, and human-centered impact, Amaravati Foundation connects donors,
          institutions, and experts to transform access to education and healthcare.
        </p>
        <LinkButton href="/about" variant="ghost" className="group">
          Learn More <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
        </LinkButton>
      </div>
    </section>
  );
}

export function EducationInitiativesSection() {
  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Education Access"
          title="Global Learning Pathways for Every Ambitious Student"
          description="Strategic counseling, scholarships, and mobility support that translate aspiration into opportunity."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {educationPrograms.map((program) => (
            <article key={program.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <program.icon className="mb-4 size-8 text-[#1D4ED8]" />
              <h3 className="mb-3 font-serif text-2xl text-[#0B1F3A]">{program.title}</h3>
              <p className="text-sm text-slate-600">{program.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MedicalTourismSection() {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2 lg:px-10">
      <div className="space-y-6">
        <SectionHeading
          eyebrow="Medical Tourism"
          title="Compassionate, Affordable, and World-Class Healthcare in India"
          description="We make complex treatment journeys feel coordinated, transparent, and deeply human."
        />
        <div className="space-y-4">
          {medicalPillars.map((pillar) => (
            <div key={pillar.title} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <pillar.icon className="mt-1 size-5 text-emerald-600" />
              <div>
                <h3 className="font-semibold text-[#0B1F3A]">{pillar.title}</h3>
                <p className="text-sm text-slate-600">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
        <LinkButton href="/medical-tourism">Explore Patient Services</LinkButton>
      </div>
      <div className="relative min-h-96 overflow-hidden rounded-3xl border border-emerald-100">
        <Image
          src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80"
          alt="Doctors supporting international patient care"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </section>
  );
}

export function WhyDonateSection() {
  return (
    <section className="bg-gradient-to-b from-white to-[#F8FAFC] py-20">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Why Donate"
          title="Purpose-Led Giving with Transparent, Measurable Outcomes"
          description="Your support delivers scholarships, treatment access, and long-term community resilience."
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {whyDonatePoints.map((point) => (
            <article key={point.title} className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
              <point.icon className="mx-auto mb-4 size-8 text-[#C9A227]" />
              <h3 className="font-serif text-2xl text-[#0B1F3A]">{point.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{point.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ImpactStoriesSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
      <SectionHeading
        eyebrow="Impact Stories"
        title="Lives Changed Through Collective Action"
        description="A few voices from families, students, and institutions we have served."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {impactStories.map((story) => (
          <article key={story.name} className="rounded-3xl border border-slate-200 bg-white p-6">
            <p className="text-slate-700">“{story.quote}”</p>
            <p className="mt-6 font-semibold text-[#0B1F3A]">{story.name}</p>
            <p className="text-sm text-slate-500">{story.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function PartnershipsSection() {
  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Global Partnerships"
          title="Trusted by Institutions, Hospitals, and Social Impact Networks"
          description="We collaborate across education, healthcare, and philanthropy to create scalable social outcomes."
          align="center"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partnerLogos.map((partner) => (
            <div
              key={partner}
              className="rounded-2xl border border-slate-200 bg-white px-6 py-5 text-center text-sm font-semibold text-slate-600"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBannerSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
      <div className="rounded-3xl bg-gradient-to-r from-[#0B1F3A] via-[#1D4ED8] to-[#0B1F3A] px-8 py-14 text-white md:px-16">
        <div className="grid gap-8 md:grid-cols-[1.4fr_0.6fr] md:items-center">
          <div>
            <h3 className="font-serif text-4xl leading-tight">Become the reason someone gets a future, and someone gets healed.</h3>
            <p className="mt-4 max-w-2xl text-slate-100">
              Join our donor and partner network to fund scholarships, sponsor treatments, and build resilient communities.
            </p>
          </div>
          <div className="space-y-3">
            <LinkButton href="/donate" className="w-full bg-white text-[#0B1F3A] hover:bg-slate-100">
              <CircleDollarSign className="mr-2 size-4" /> Donate Now
            </LinkButton>
            <LinkButton href="/partnerships" variant="secondary" className="w-full">
              <HandHeart className="mr-2 size-4" /> Become a Partner
            </LinkButton>
            <LinkButton href="/medical-tourism" variant="secondary" className="w-full">
              <Hospital className="mr-2 size-4" /> Patient Consultation
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
