// src/app/contact/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import TextReveal from "@/components/animations/TextReveal";
import FadeIn from "@/components/animations/FadeIn";

export const metadata: Metadata = {
  title: "Contact | ROCKESH",
  description: "Let's discuss your vision for precision. High-end residential development inquiry.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-8 pt-8 mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <TextReveal trigger={false}>
              <h1 className="text-[3.5rem] md:text-[5rem] font-headline leading-[1.1] tracking-tight text-primary mb-12">
                <span className="reveal-line block overflow-hidden">Let&apos;s discuss your</span>
                <span className="reveal-line block overflow-hidden">vision for precision.</span>
              </h1>
            </TextReveal>
          </div>
          <FadeIn className="lg:col-span-4 pb-2" delay={0.5}>
            <p className="text-lg md:text-xl text-secondary font-body leading-relaxed max-w-sm">
              High-end residential development requires a standard of
              communication equal to the standard of execution. Our team is ready
              to review your technical requirements.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Studio & Form */}
      <section className="max-w-[1440px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-20 pb-24">
        {/* Left: Our Studio */}
        <FadeIn className="lg:col-span-4">
          <h2 className="text-[0.75rem] uppercase font-body tracking-[0.2em] text-secondary mb-12 flex items-center gap-4">
            <span className="w-8 h-px bg-outline-variant/30" /> Our Studio
          </h2>
          <div className="space-y-16">
            <div>
              <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4">
                Location
              </label>
              <address className="not-italic text-xl font-body text-primary leading-relaxed">
                142 Execution Plaza, Ste 900
                <br />
                Austin, Texas 78701
              </address>
              <div className="mt-8 w-full h-[300px] bg-surface-container-low overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC017oTtgisdSGpdchK1HUPrlhdIChO_2Bhcgb4EcajNpsgQw01vJcFU3AqrCloL3bml145oHd6LZoJnJuaZ1WXj4RTyHBu1_YTtOMw2j9JOS94p_SnBIR5ov16qiBdE9PpJce3E21ijoVBQlvgnmE-IeSd0jBZSy5QODyB_40ZPpnR3d277g8qgZ3hm4SKTpaea5gflwpmQu2rhAO12v67xLtOLYMx2zEQuK1gJbk1UqBDTnAA4wCiQEd3IPZf7e7UWA2csvj_seU"
                  alt="Minimalist architectural map of Austin Texas"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4">
                Direct Inquiry
              </label>
              <a
                className="block text-xl font-body text-primary hover:text-secondary transition-colors mb-2"
                href="tel:+15128821904"
              >
                +1 (512) 882 1904
              </a>
              <a
                className="block text-xl font-body text-primary hover:text-secondary transition-colors"
                href="mailto:projects@rockesh.com"
              >
                projects@rockesh.com
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Right: Inquiry Form */}
        <FadeIn className="lg:col-span-8" delay={0.2}>
          <form className="space-y-0 border-t border-l border-outline-variant/20">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-8 border-r border-b border-outline-variant/20 group">
                <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4 group-focus-within:text-primary transition-colors">
                  Full Name
                </label>
                <input
                  className="w-full bg-transparent border-none p-0 text-lg font-body focus:ring-0 placeholder:text-outline-variant/40"
                  placeholder="ALEXANDER VANCE"
                  type="text"
                  required
                />
              </div>
              <div className="p-8 border-b border-outline-variant/20 group">
                <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4 group-focus-within:text-primary transition-colors">
                  Email Address
                </label>
                <input
                  className="w-full bg-transparent border-none p-0 text-lg font-body focus:ring-0 placeholder:text-outline-variant/40"
                  placeholder="CLIENT@DOMAIN.COM"
                  type="email"
                  required
                />
              </div>
              <div className="p-8 border-r border-b border-outline-variant/20 group">
                <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4 group-focus-within:text-primary transition-colors">
                  Project Type
                </label>
                <select className="w-full bg-transparent border-none p-0 text-lg font-body focus:ring-0 appearance-none cursor-pointer">
                  <option>PRIVATE RESIDENCE</option>
                  <option>ESTATE MASTERPLAN</option>
                  <option>COMMERCIAL REHABILITATION</option>
                  <option>OTHER</option>
                </select>
              </div>
              <div className="p-8 border-b border-outline-variant/20 group">
                <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4 group-focus-within:text-primary transition-colors">
                  Estimated Timeline
                </label>
                <select className="w-full bg-transparent border-none p-0 text-lg font-body focus:ring-0 appearance-none cursor-pointer">
                  <option>IMMEDIATE REVIEW</option>
                  <option>6-12 MONTHS</option>
                  <option>PLANNING PHASE</option>
                </select>
              </div>
            </div>
            <div className="p-8 border-b border-outline-variant/20 group">
              <label className="block text-[0.65rem] uppercase font-body tracking-widest text-on-surface-variant mb-4 group-focus-within:text-primary transition-colors">
                Project Brief
              </label>
              <textarea
                className="w-full bg-transparent border-none p-0 text-lg font-body focus:ring-0 resize-none placeholder:text-outline-variant/40"
                placeholder="DESCRIBE THE SCALE AND ARCHITECTURAL INTENT OF THE PROJECT..."
                rows={4}
              />
            </div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-8 gap-8">
              <div className="flex items-center gap-3 text-secondary">
                <span
                  className="material-symbols-outlined text-[1.2rem]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified_user
                </span>
                <span className="text-[0.65rem] uppercase font-body tracking-widest">
                  Confidential Submission
                </span>
              </div>
              <button
                className="w-full md:w-auto bg-primary text-on-primary px-16 py-6 text-[0.75rem] font-medium tracking-[0.2em] uppercase hover:bg-tertiary transition-all"
                type="submit"
              >
                SUBMIT INQUIRY
              </button>
            </div>
          </form>
        </FadeIn>
      </section>

      {/* Closing Quote */}
      <section className="mt-16 mb-20 max-w-[1440px] mx-auto px-8 text-center">
        <div className="py-32 border-y border-outline-variant/20 relative overflow-hidden">
          <TextReveal>
            <h2 className="text-4xl md:text-7xl font-headline italic text-primary max-w-4xl mx-auto leading-tight">
              <span className="reveal-line block overflow-hidden">&ldquo;Execution is the only</span>
              <span className="reveal-line block overflow-hidden">measure of intent.&rdquo;</span>
            </h2>
          </TextReveal>
          <div className="absolute top-1/2 left-0 w-full h-px bg-outline-variant/10 -z-0" />
        </div>
      </section>
    </>
  );
}
