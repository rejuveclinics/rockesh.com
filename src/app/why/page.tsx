// src/app/why/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TextReveal from "@/components/animations/TextReveal";
import FadeIn from "@/components/animations/FadeIn";
import SectionLabel from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "Why ROCKESH | The Architectural Editor",
  description: "Development is a fractured process. Rockesh applies the Monolith Philosophy for zero-drift execution.",
};

export default function WhyPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-8 py-20 md:py-32 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-10">
            <FadeIn>
              <SectionLabel className="mb-8 block">THE RATIONALE</SectionLabel>
            </FadeIn>
            <TextReveal>
              <h1 className="text-6xl md:text-[5.5rem] leading-[0.95] tracking-tight font-light text-primary mb-12 italic font-headline">
                <span className="reveal-line block overflow-hidden">Development is a</span>
                <span className="reveal-line block overflow-hidden">fractured process.</span>
              </h1>
            </TextReveal>
            <FadeIn className="max-w-2xl" delay={0.4}>
              <p className="text-xl md:text-2xl font-normal leading-relaxed text-on-surface-variant">
                Most development projects fail during execution. Costs creep.
                Timelines stretch. The vision dissipates between the blueprint and
                the build.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Full-bleed Image */}
      <section className="w-full px-8 mb-40">
        <div className="aspect-[21/9] w-full overflow-hidden relative">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGEcgDM3GAraGCOUAnUf8N7LvUWYNFT-HXzR-uc_11v84vLaAXR5bSkI45Yi_M9OtQ5X1HFnyNEhYLUZ9RwohfQwQ4Ob_z1ppzEYvdD1Zzq0TNvUsGDCnen2hmIeHzx0foM94P98nBmwt3z7AFoCuKUzzixADrdScxI8i7Zomt2HxoxaDxlzOQ7GvAaPuhJTa0WSJhw0oqyeEqyl2RricR4WkKHm86Ad-hb8h_RFxrFsWqeQcT4CsizodCW1KhsAfuvQrlLiIMp8Q"
            alt="Monolithic concrete architectural structure"
            fill
            sizes="100vw"
            className="object-cover grayscale brightness-90 hover:scale-105 transition-transform duration-1000"
          />
        </div>
      </section>

      {/* Structural Weaknesses */}
      <section className="px-8 py-20 max-w-[1440px] mx-auto border-t border-primary/10">
        <FadeIn>
          <div className="mb-16">
            <h2 className="text-4xl font-light tracking-tight text-primary font-headline">Structural Weaknesses</h2>
          </div>
        </FadeIn>
        <FadeIn stagger={0.15}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-px md:bg-primary/10">
            {[
              { num: "01 / EROSION", title: "Financial Erosion", desc: "Budgets expand as hidden costs emerge from uncoordinated vendors. Without central oversight, the financial integrity of the project dissolves." },
              { num: "02 / DRIFT", title: "Chronology Drift", desc: "Timelines slip. A single delay in the chain triggers a cascade of inefficiencies. Execution lacks the momentum required for architectural precision." },
              { num: "03 / DILUTION", title: "Diluted Vision", desc: "Vendors operate in silos, prioritizing convenience over intent. The original vision fades as compromises are made without the designer present." },
            ].map((item) => (
              <div key={item.num} className="bg-surface md:p-12">
                <span className="text-[0.7rem] uppercase tracking-widest text-secondary mb-4 block">{item.num}</span>
                <h3 className="text-2xl mb-6 font-headline">{item.title}</h3>
                <p className="text-on-surface-variant leading-relaxed mb-8">{item.desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Monolith Philosophy */}
      <section className="bg-primary text-on-primary py-32 px-8">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
            <FadeIn className="md:col-span-8">
              <SectionLabel className="text-on-primary-container mb-12 block">OUR ARCHITECTURE OF PROCESS</SectionLabel>
              <h2 className="text-5xl md:text-7xl font-light leading-tight font-headline">
                The Monolith Philosophy.
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.3}>
            <div className="mt-20 md:mt-32 max-w-4xl">
              <p className="text-2xl md:text-4xl italic font-extralight leading-tight font-headline text-primary-fixed">
                &ldquo;We stay close to every part of the process so nothing
                drifts and nothing gets missed.&rdquo;
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Zero Drift Execution */}
      <section className="px-8 py-32 max-w-[1440px] mx-auto">
        <FadeIn>
          <div className="mb-24">
            <SectionLabel className="mb-8 block">THE METHODOLOGY</SectionLabel>
            <h2 className="text-5xl font-light tracking-tight text-primary font-headline">Zero Drift Execution.</h2>
          </div>
        </FadeIn>
        <FadeIn stagger={0.12}>
          <div className="space-y-0">
            {[
              { num: "01", title: "Blueprint Hardening", desc: "We stress-test every specification before a single shovel hits the ground. Our blueprints aren't suggestions; they are immutable directives." },
              { num: "02", title: "Material Chain", desc: "Direct procurement from primary sources ensures that the tactile quality of the project is never compromised by secondary market substitutions." },
              { num: "03", title: "Precision Handover", desc: "A meticulous final inspection where every joint, surface, and system is verified against our original architectural manifesto." },
            ].map((step, i) => (
              <div
                key={step.num}
                className={`grid grid-cols-1 md:grid-cols-12 border-t ${i === 2 ? "border-b" : ""} border-primary/10 py-12 group hover:bg-surface-container-low transition-colors duration-500`}
              >
                <div className="md:col-span-1 text-[0.75rem] font-bold text-primary py-1">{step.num}</div>
                <div className="md:col-span-4">
                  <h3 className="text-3xl font-light mb-4 md:mb-0 font-headline">{step.title}</h3>
                </div>
                <div className="md:col-span-6 md:col-start-7">
                  <p className="text-on-surface-variant leading-relaxed max-w-lg">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* CTA */}
      <section className="px-8 py-32 bg-surface-container-low">
        <div className="max-w-[1440px] mx-auto text-center">
          <TextReveal>
            <h2 className="text-5xl md:text-6xl font-light mb-16 italic font-headline text-primary">
              <span className="reveal-line block overflow-hidden">Experience the certainty</span>
              <span className="reveal-line block overflow-hidden">of precision.</span>
            </h2>
          </TextReveal>
          <FadeIn delay={0.4}>
            <Link href="/contact" className="inline-block bg-primary text-on-primary text-[0.8rem] tracking-[0.2em] font-medium px-16 py-6 hover:bg-on-surface-variant transition-colors duration-300">
              OUR PROTOCOL
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
