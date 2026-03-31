// src/app/what-we-do/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TextReveal from "@/components/animations/TextReveal";
import FadeIn from "@/components/animations/FadeIn";
import SectionLabel from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "What We Do | ROCKESH",
  description:
    "Precision in execution. We architect investments through development, acquisition, and rigorous project execution.",
};

export default function WhatWeDoPage() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-8 pt-32 pb-20">
        <div className="max-w-4xl">
          <FadeIn>
            <SectionLabel className="mb-6 block">Capabilities</SectionLabel>
          </FadeIn>
          <TextReveal>
            <h1 className="text-[3.5rem] md:text-[5.5rem] leading-[1.1] font-extralight tracking-tight text-primary mb-12 italic font-headline">
              <span className="reveal-line block overflow-hidden">Precision in Execution.</span>
            </h1>
          </TextReveal>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <FadeIn className="md:col-span-7" delay={0.3}>
            <p className="text-xl md:text-2xl font-light text-on-surface-variant leading-relaxed">
              We don&apos;t just build structures; we architect investments. Every
              brick laid and every contract signed is part of a disciplined
              framework designed for maximum residential impact.
            </p>
          </FadeIn>
          <div className="md:col-span-5 flex justify-end">
            <div className="w-full h-[1px] bg-outline-variant/30 mb-4" />
          </div>
        </div>
      </section>

      {/* Development Section */}
      <section className="bg-surface-container-low py-28 px-8">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <FadeIn className="order-2 md:order-1" direction="left">
            <div className="aspect-[4/5] bg-surface overflow-hidden relative">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbDgW4ui-dR6Qrs39-q_Wh4K_KDB6ep_jYcvHBBpbm1MVJmPGp4hVX2lvpA2BVymNAjhTCk385n7ez_Nolqh1s17UOzU2ZjsvVBdBJzwOlyNtgNfz3ZTA7kTVXnOymmZnL0wv5y5z4qdqsoeyoaXtsyhF0OC5dOs0GYFSVmc6tF0mt3ojXr5rfHqKSJRKYrunpNt8xg7xZsQwk1RBTQB_JecEHLC_AUWqigmlr8Swm7AIv-0z30-_WjCHFFle0xYskBnLCxFWfeXk"
                alt="Modern architectural construction site"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
          <div className="order-1 md:order-2">
            <FadeIn>
              <SectionLabel className="mb-4 block">01 — Operations</SectionLabel>
              <h2 className="text-5xl font-light mb-8 text-primary font-headline">Development</h2>
              <p className="text-lg text-on-surface-variant mb-12 leading-relaxed">
                Ground-up builds and large-scale renovations. From early planning
                through construction, everything is structured and tracked. We
                treat every square foot as a mathematical equation for value.
              </p>
            </FadeIn>
            <FadeIn stagger={0.1} delay={0.2}>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 pb-6 border-b border-outline-variant/20">
                  <span className="material-symbols-outlined text-primary mt-1">architecture</span>
                  <div>
                    <h4 className="font-medium uppercase text-xs tracking-widest mb-1">Architectural Oversight</h4>
                    <p className="text-sm text-secondary">Maintaining design integrity from blueprint to finishing.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4 pb-6 border-b border-outline-variant/20">
                  <span className="material-symbols-outlined text-primary mt-1">inventory</span>
                  <div>
                    <h4 className="font-medium uppercase text-xs tracking-widest mb-1">Material Procurement</h4>
                    <p className="text-sm text-secondary">Sourcing premium finishes that endure both time and trends.</p>
                  </div>
                </li>
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Acquisition Section */}
      <section className="py-28 px-8 bg-surface">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <FadeIn className="max-w-2xl">
              <SectionLabel className="mb-4 block">02 — Strategy</SectionLabel>
              <h2 className="text-5xl font-light mb-8 text-primary font-headline">Acquisition</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Identifying and securing properties with strong upside. Not just
                based on location but on what can realistically be built,
                improved, and executed. We look where others overlook.
              </p>
            </FadeIn>
          </div>
          <FadeIn stagger={0.15}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
              {[
                {
                  src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvMbEuJQhC3dasurXv1F6jncsJif04vWLJ_EzI9N_ntzuojl9pEy_HMScuZFdU_Q-NAFjcX2x73ue8U3EmcuF6HLpp2Dzs9iMUq9n_CPdDLJU6NhdNouIjKfM-pmmOTIi2Qq6dU-5r1EeYq94Nwcu4_npfUZiXETXNvaiSNGyRm_X8ej6zOUIrfiEZ8R4heapA31g7fvd0qQS3_odXooLh6ZszNgS3DaZxhOLCa22Fz5W6jUlnK5wGVc3sC53K34Eo6qQIaCo_Dfs",
                  alt: "Contemporary luxury villa at dusk",
                  label: "Metropolitan Portfolio I",
                },
                {
                  src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDnZRhVWs-T06eXgxYnQ6XGmrD70Y1vuIRu2f4iyepoad9x30H8Rb4_hcdJBNC49VV4LGXj69DSI9-KRRqRQvvR43C4zBkgoDSk0gGnhh7aDOy3aG-35zhPZvfSEF2zC6NHVs5btp7hW3zotaKEkvpudvwCADkTdED4y-ZhPZymXhjX7ejqXBzeFZcMHxjXygrkhEtMg0qDniwJaQGZ4K8u_Q-4E28Rl0XFMwb1CSlucsyZvjzp3nH7fcD9xqhTeVqj3Ds_YaH-V8",
                  alt: "Minimalist architectural concrete facade",
                  label: "Adaptive Re-use A1",
                },
                {
                  src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaTluI3s76QNxnA49MLV0fCpLERLOmxOWRTJ78rwlcKBfFeQP8kbNi9vY3NebjFr2Xma8OJBzYK7TCVNcoLibofGpDKa-tlx6glzIfgR8bcD9wLk1k0UHS2-NpDjesSmCFMuU74Ac3jc53eNk7Nc2IFWE1HPkcFIXZlmgc7X1goVd0TPgeIlPsvE3-tw0UGqqvDPO--QQRsMZbtfjGN7j6--dwLdLC6VlpOu9f8RxGtAGveb59-Aowf1C9BjFh-nxwZWEKKJiylsQ",
                  alt: "Ultra-modern living space with double-height ceilings",
                  label: "Coastal Development",
                },
              ].map((img) => (
                <div key={img.label} className="group relative overflow-hidden bg-surface-container aspect-square">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <span className="text-on-primary font-medium tracking-widest text-xs uppercase">{img.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-28 px-8">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-20">
            <FadeIn>
              <SectionLabel className="mb-4 block">The Methodology</SectionLabel>
              <h2 className="text-5xl font-light text-primary italic font-headline">How We Build</h2>
            </FadeIn>
          </div>
          <FadeIn stagger={0.12}>
            <div className="grid grid-cols-1 md:grid-cols-4 border-t border-primary/10">
              {[
                { num: "01", title: "Underwriting", desc: "Aggressive data analysis to ensure financial viability before the first offer is ever made." },
                { num: "02", title: "Architecture", desc: "Collaborating with leading residential designers to optimize spatial efficiency and aesthetic appeal." },
                { num: "03", title: "Deployment", desc: "Activating on-site crews under strict project management oversight to ensure zero-day delays." },
                { num: "04", title: "Liquidity", desc: "Strategic market positioning to ensure high-velocity exit and maximum return on equity." },
              ].map((step, i) => (
                <div key={step.num} className={`p-10 ${i < 3 ? "border-b md:border-b-0 md:border-r" : ""} border-primary/10 relative`}>
                  <span className="text-[4rem] font-headline text-outline-variant/30 absolute top-4 left-4">{step.num}</span>
                  <div className="mt-16">
                    <h3 className="text-xl font-medium mb-4">{step.title}</h3>
                    <p className="text-sm text-secondary leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Execution Section */}
      <section className="py-28 px-8 bg-tertiary text-on-tertiary">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          <FadeIn className="md:col-span-4">
            <SectionLabel className="text-surface-variant/60 mb-4 block">03 — Delivery</SectionLabel>
            <h2 className="text-5xl font-light mb-8 text-surface leading-tight font-headline">Execution</h2>
            <p className="text-lg text-surface-variant/80 mb-12">
              We run the project. That means: managing vendors, controlling costs,
              tracking progress, pushing timelines. We are the stewards of your
              investment&apos;s momentum.
            </p>
          </FadeIn>
          <FadeIn className="md:col-span-8" stagger={0.1} delay={0.2}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-surface-variant/20">
              {[
                { title: "Vendor Management", desc: "Direct relationships with specialist trades. We don't hire just anyone; we hire the best and manage them with rigorous precision." },
                { title: "Cost Control", desc: "Real-time budget tracking. We maintain a zero-tolerance policy for unexpected overhead, ensuring margins are protected." },
                { title: "Progress Tracking", desc: "Digital logging of every milestone. You see what we see, providing complete transparency into the development lifecycle." },
                { title: "Timeline Integrity", desc: "Compounding gains through speed. We minimize the interval between acquisition and exit without compromising quality." },
              ].map((card) => (
                <div key={card.title} className="bg-tertiary p-12">
                  <h4 className="text-2xl font-light mb-6 text-surface font-headline">{card.title}</h4>
                  <p className="text-sm text-surface-variant/70 leading-relaxed mb-6">{card.desc}</p>
                  <div className="h-px w-12 bg-surface-variant/40" />
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 px-8 bg-surface border-t border-outline-variant/10">
        <div className="max-w-[1440px] mx-auto text-center">
          <TextReveal>
            <h2 className="text-[4.5rem] md:text-[7rem] font-headline font-extralight tracking-tighter text-primary mb-12 italic">
              <span className="reveal-line block overflow-hidden">Ready to Build?</span>
            </h2>
          </TextReveal>
          <FadeIn delay={0.4}>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Link href="/contact" className="bg-primary text-on-primary px-12 py-5 label-text hover:bg-on-surface-variant transition-colors w-full md:w-auto text-center">
                PARTNER WITH US
              </Link>
              <button className="bg-transparent border border-outline-variant text-primary px-12 py-5 label-text hover:bg-surface-container-low transition-colors w-full md:w-auto">
                DOWNLOAD PORTFOLIO
              </button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
