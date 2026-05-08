import type { Metadata } from "next";

import {
  AboutPreviewSection,
  CtaBannerSection,
  EducationInitiativesSection,
  HeroSection,
  ImpactStoriesSection,
  MedicalTourismSection,
  PartnershipsSection,
  TrustIndicators,
  WhyDonateSection,
} from "@/components/home-sections";

export const metadata: Metadata = {
  title: "Amaravati Foundation | Transforming Lives Through Education & Healthcare",
  description:
    "Amaravati Foundation connects students, patients, and communities to education access, medical tourism support, scholarships, and measurable social impact.",
  openGraph: {
    title: "Amaravati Foundation",
    description: "Premium global trust platform for education access and healthcare impact.",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustIndicators />
      <AboutPreviewSection />
      <EducationInitiativesSection />
      <MedicalTourismSection />
      <WhyDonateSection />
      <ImpactStoriesSection />
      <PartnershipsSection />
      <CtaBannerSection />
    </>
  );
}
