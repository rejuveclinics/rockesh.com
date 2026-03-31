import Image from "next/image";
import Link from "next/link";
import TextReveal from "@/components/animations/TextReveal";
import FadeIn from "@/components/animations/FadeIn";
import SectionLabel from "@/components/ui/SectionLabel";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen -mt-24 pt-24 flex flex-col justify-end px-8 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-surface">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4AZatqShsBu-_Yv5YzEOjYUYWWakBaAlSF5Wci1B6bz3JV7cfNbiI_J2FFMto9dDe5E-jzwmg_-9BwSQF4B-4V6uswroMpE_tSM-rHAxdOt1fD5yBxICtyMh7RPhD27CfGMZhv81Tdjg2hBiOkW7-sng_xTS1gUbajRQ_J0_OA7CXF4ucq5HSzcgM_-4SMMyRAn-2MPGC3HSgsW-Ds1hlLMK51Vhy1WrXcRSluQs9_dLs0ycHoDDe4RsukD-gRJTEN_GAH1wMTQ8"
            alt="Monochrome architectural photograph of a luxury modern residential villa"
            fill
            sizes="100vw"
            className="object-cover opacity-20 grayscale"
            priority
          />
        </div>
        <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9">
            <TextReveal trigger={false}>
              <h1 className="text-[3.5rem] md:text-[6rem] font-headline leading-[0.9] tracking-tighter mb-8">
                <span className="reveal-line block overflow-hidden">We develop and execute</span>
                <span className="reveal-line block overflow-hidden">residential projects</span>
                <span className="reveal-line block overflow-hidden">with discipline.</span>
              </h1>
            </TextReveal>
          </div>
          <FadeIn className="lg:col-span-3 pb-4" delay={0.6}>
            <p className="text-secondary font-body leading-relaxed mb-8">
              Rockesh handles acquisition, development, and project execution
              across high-value residential properties. We keep budgets tight,
              timelines controlled, and every moving piece accounted for.
            </p>
            <Link
              href="/projects"
              className="block w-full py-4 bg-primary text-on-primary text-[0.75rem] font-medium tracking-widest uppercase text-center hover:bg-opacity-90 transition-all"
            >
              VIEW PERFORMANCE
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Divider */}
      <div className="px-8 max-w-[1440px] mx-auto">
        <div className="h-[1px] w-full bg-outline-variant/20" />
      </div>

      {/* Core Services */}
      <section className="py-32 px-8 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-8">
          <FadeIn>
            <SectionLabel>Our Core Services</SectionLabel>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-2xl md:text-4xl font-headline max-w-2xl leading-tight">
              A holistic approach to residential asset management, from
              identification to handover.
            </p>
          </FadeIn>
        </div>
        <FadeIn stagger={0.15}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-outline-variant/20 border border-outline-variant/20">
            <div className="bg-surface p-12 flex flex-col h-full group hover:bg-surface-container-low transition-colors duration-500">
              <span className="material-symbols-outlined text-4xl mb-12 text-primary">account_balance</span>
              <h3 className="text-xl font-headline mb-4">Acquisition</h3>
              <p className="text-sm leading-relaxed text-secondary">
                Data-driven identification of undervalued residential assets. We
                execute with speed and financial surgicality.
              </p>
            </div>
            <div className="bg-surface p-12 flex flex-col h-full group hover:bg-surface-container-low transition-colors duration-500">
              <span className="material-symbols-outlined text-4xl mb-12 text-primary">architecture</span>
              <h3 className="text-xl font-headline mb-4">Development</h3>
              <p className="text-sm leading-relaxed text-secondary">
                Architectural stewardship focused on maximizing spatial efficiency
                and aesthetic permanence without budget drift.
              </p>
            </div>
            <div className="bg-surface p-12 flex flex-col h-full group hover:bg-surface-container-low transition-colors duration-500">
              <span className="material-symbols-outlined text-4xl mb-12 text-primary">gavel</span>
              <h3 className="text-xl font-headline mb-4">Execution</h3>
              <p className="text-sm leading-relaxed text-secondary">
                Rigorous project management that treats the construction phase as
                a sequence of high-precision events.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Selected Portfolio */}
      <section className="py-32 bg-surface-container-low">
        <div className="px-8 max-w-[1440px] mx-auto mb-20">
          <FadeIn>
            <SectionLabel className="mb-4 block">Selected Portfolio</SectionLabel>
            <div className="h-[1px] w-12 bg-primary" />
          </FadeIn>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 max-w-[1440px] mx-auto">
          {[
            {
              name: "MALIBU",
              label: "Estate Development",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOUqq4C_3CZeeGfXBUQq7lIpjPyTK91Ywm1pGc_t_QmPvbutear5jCY3_HVyfHCsCdrFP_665_HAVBVJOTw4y-FMN-aY1OCRlpyaWIX6j_90HeLEhuQSky2idr52RDbbU7SXT4ZoBMhQjPQ3C5nUo5ikyoWC9tc-uTCZ1mYLLLRky0Lft9-6zubGRtfsr8xP89kAv6l75ntvMjeNB66HYGN59LmHWrCU-Y98y9T3wFcu8SV6IJfAO9fnFxwVPL4UQPtBcgQXNCaak",
              alt: "Dramatic minimalist interior of a luxury residence",
              offset: "",
            },
            {
              name: "HIDDEN HILLS",
              label: "Residential Execution",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhcF-Y2yRv0mt1xfc10v_4a-1Pa4T0tHjUXpTrJ1PhcWBkAjGYVayJ4I1B9BlzZGsgwTlRd2FEO4D-Sz57lhk9oBGnyOxIOcIBz2dSbpAYDLCbxP-_5Ad-6bAQmzTc3mWxSIFCVs-m0nd0llsObKbSen5nMr0IYPjfo-x_Ayc2q_Gq1XJtzk3RkWyk9xvz3U6yd21_sEfRoDtDhDN0xReVQ3UfiskQa8pnnjdRv4b4ImyRwwLKli7ieEmaot4uMJrhmCm30X7VsPM",
              alt: "Exterior of a modern desert mansion",
              offset: "md:mt-24",
            },
            {
              name: "CHELSEA",
              label: "Urban Acquisition",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdAsBhVajB8HUQXUvtJT-AXU-vOiz92kgQI3PnPAFRt38-e9yDh24xkm96my-HwjZqbOiv2Nko3LMaJdtYAM5lcv1xLG9_xV58cc2bZIaKAVdaxjrUMdjaUwI27_4qD46o1CcBIRDBUPZbJ1kvO3jQPY82TYTM_fVD-nP7GH0sv-7cee9YH1KSqG9FbqJYXNOqsIug1TBNPTn5L0S8QwJIiOAjwYThgV5MEc-TUTerYjjgVq2nuLAof04KfuixAXHQGv5ow5doNoY",
              alt: "Modern brutalist apartment building facade",
              offset: "md:-mt-24",
            },
            {
              name: "ASPEN",
              label: "Asset Management",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1JxRAiCdFDNoFPH5U1g9JJloVtZJ2avpJOYrnH_qQQ2wnv8eHM4h9TZPW8MvLSTwH9SkGBH_yTMa1NZdHX96-ZBRlZIdldXLk0wY-vs4dY_oo_7FMTJZHFRsToXRp9MvB7TXrRxjtfm05mQh9OdbyaGaswkGZPTWs5G1-fs3TTDImZsjeZSOaVg96tvS1vzCH-HJkPpgkPs7qNg7oBTE9q3GV5o_k3x0UdfehOR3w-bgKKsaGnAsELAnbjH726lR5-9J4jsYhwd0",
              alt: "Aerial view of a luxury residential compound",
              offset: "",
            },
          ].map((project, i) => (
            <FadeIn key={project.name} delay={i * 0.15}>
              <div className={`relative group cursor-pointer overflow-hidden aspect-[4/5] ${project.offset}`}>
                <Image
                  src={project.src}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-40" />
                <div className="absolute bottom-12 left-12 right-12 flex flex-col">
                  <span className="text-surface text-[0.7rem] uppercase tracking-widest mb-2 font-medium">
                    {project.label}
                  </span>
                  <h3 className="text-surface text-6xl md:text-8xl font-headline tracking-tighter leading-none -ml-1">
                    {project.name}
                  </h3>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="relative py-40 bg-tertiary overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnTLzgzn6sMgqekXo8QDxOQMtXd0twOKal8V0XnbP8DEF9noZy5EJtbFNhy0m61IARctYD3OLn2hz10t3b2sI2no945BwQCAq9BcTvCaIoghGD8hsGnE-soSSsMyF-DP0nBJuoWn6Ynk3PcRsWRElD3KAvLGsTElI_Ngwri4yHI_ektkN2MF89lld5U_RrxGXW1QDb9KrF80YZb2QaosMNRhTD2MsxWo1jSiIvdgIvYAkxaHxTb1EMamlh7rlNF9vGFS2_QZp5FEk"
            alt="Technical architectural floor plan"
            fill
            sizes="100vw"
            className="object-cover grayscale"
          />
        </div>
        <div className="px-8 max-w-[1440px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <TextReveal>
              <h2 className="text-4xl md:text-7xl font-headline text-surface leading-[1.1] tracking-tight">
                <span className="reveal-line block overflow-hidden">Discipline is our</span>
                <span className="reveal-line block overflow-hidden">primary material.</span>
              </h2>
            </TextReveal>
            <FadeIn delay={0.3}>
              <div className="space-y-8">
                <p className="text-surface-variant/80 font-body text-lg leading-relaxed italic">
                  &ldquo;In an industry prone to chaotic variables, we believe
                  that rigorous control is the only path to architectural and
                  financial excellence.&rdquo;
                </p>
                <div className="grid grid-cols-2 gap-12 pt-8 border-t border-surface/10">
                  <div>
                    <span className="block text-surface text-3xl font-headline mb-2">99.4%</span>
                    <span className="text-surface-variant/60 text-[0.65rem] uppercase tracking-widest">
                      Budget Precision
                    </span>
                  </div>
                  <div>
                    <span className="block text-surface text-3xl font-headline mb-2">12+</span>
                    <span className="text-surface-variant/60 text-[0.65rem] uppercase tracking-widest">
                      Global Awards
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-8 max-w-[1440px] mx-auto border-b border-outline-variant/10">
        <div className="flex flex-col items-center text-center">
          <TextReveal>
            <h2 className="text-6xl md:text-[8rem] font-headline tracking-tighter mb-16 leading-none">
              <span className="reveal-line block overflow-hidden">Ready for Execution.</span>
            </h2>
          </TextReveal>
          <FadeIn stagger={0.15}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 w-full mb-20 text-left">
              <div className="space-y-4">
                <h4 className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-secondary">
                  Communication
                </h4>
                <p className="text-xl font-body">+1 (555) 012 3456</p>
                <p className="text-xl font-body">protocol@rockesh.com</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-secondary">
                  Headquarters
                </h4>
                <p className="text-xl font-body leading-tight">
                  1200 Architecture Row,
                  <br />
                  New York, NY 10013
                </p>
              </div>
              <div className="flex items-end justify-start md:justify-end">
                <Link
                  href="/contact"
                  className="px-12 py-6 bg-primary text-surface text-[0.8rem] font-bold tracking-widest uppercase hover:bg-secondary transition-colors w-full md:w-auto text-center"
                >
                  INITIATE PROTOCOL
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
