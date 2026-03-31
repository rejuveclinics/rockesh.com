// src/app/projects/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TextReveal from "@/components/animations/TextReveal";
import FadeIn from "@/components/animations/FadeIn";

export const metadata: Metadata = {
  title: "Projects | ROCKESH",
  description: "Defining the landscape of modern luxury through precision engineering and intentional aesthetics.",
};

const ARCHIVE_PROJECTS = [
  { year: "2024", name: "Brentwood Oasis", type: "Residential", location: "In Progress" },
  { year: "2023", name: "The Obsidian House", type: "New Construction", location: "Palm Springs, CA" },
  { year: "2022", name: "Echo Park Studio", type: "Commercial", location: "Los Angeles, CA" },
  { year: "2021", name: "Laguna Heights", type: "Modern Renovation", location: "Orange County, CA" },
  { year: "2020", name: "Hollywood Hills Sanctuary", type: "Estate", location: "Hollywood, CA" },
];

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-8 pt-24 pb-16 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <TextReveal>
            <h1 className="font-headline text-7xl md:text-[9rem] leading-[0.9] tracking-tighter max-w-3xl">
              <span className="reveal-line block overflow-hidden">Architectural</span>
              <span className="reveal-line block overflow-hidden">Integrity.</span>
            </h1>
          </TextReveal>
          <FadeIn className="pb-4 max-w-sm" delay={0.4}>
            <p className="text-secondary font-body leading-relaxed">
              Defining the landscape of modern luxury through precision
              engineering and intentional aesthetics. Our portfolio spans coastal
              estates to urban sanctuaries.
            </p>
          </FadeIn>
        </div>
        <div className="w-full h-px bg-outline-variant/20 mt-16" />
      </section>

      {/* Featured: Malibu */}
      <section className="relative w-full h-screen overflow-hidden group">
        <div className="absolute inset-0 bg-primary/10 z-10 group-hover:bg-transparent transition-colors duration-700" />
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0CGQuei9clj4FVBh8NOOmeN034efTHtRA0-lv-mJ_00mvDAsLxrdDzC77DYE9B6BB3mc0toVNnSVCK1fz6hQA9htF2KQ6kuZGCq80eXWTtq9M1XhWAcaKPFuyo22GwtMxdbL9Er1ifVI7TapglY1dvKCjv4cuwMiQHu0-ZH-9FyQ4iFWQDpppqA1SYGYIdzbLeEtlUNNpZ1BT_v0vT2NBhNOK1nsBOBOWBi2zvr3ZvV3HTvOw8OUvwTDUYmh_Csq7iDjz126EWVY"
          alt="Modernist luxury villa in Malibu overlooking the Pacific Ocean"
          fill
          sizes="100vw"
          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
          priority
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-16 text-white">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <span className="text-[0.75rem] font-medium tracking-[0.3em] uppercase mb-4 block">Coastal Contemporary</span>
              <h2 className="font-headline text-8xl md:text-[12rem] leading-none -ml-2 mix-blend-difference">MALIBU</h2>
            </div>
            <div className="flex flex-col gap-2 border-l border-white/20 pl-8 mb-4">
              <span className="text-[0.75rem] font-medium tracking-widest uppercase opacity-80">NEW CONSTRUCTION</span>
              <span className="text-3xl font-headline italic">12,200 SQ FT</span>
              <span className="text-[0.75rem] font-medium tracking-widest uppercase opacity-80">MALIBU, CA</span>
            </div>
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="px-8 py-24 max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-y-24 gap-x-8">
        {/* Hidden Hills */}
        <FadeIn className="md:col-span-8 flex flex-col gap-6 group">
          <div className="aspect-[16/9] overflow-hidden bg-surface-container relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-hRhTU5zPbb4DCS5yV_9j4O8V-hcYbBhuFHyje6f7E_v4YD0H-RjqLFDOtTM7ooAh0i8RiT0TiK6VRCWyPwLZadH3BXbaunBnO5GgjzNI6Z1eCZH-npRpKWhEZ18Rzj1tSbwTAaoMnc69Ld5t9vWbggAsMapldEYBWFKr5--0OxRXbf0FvjSm8XEXABds_lrl2NGxO1LWDteyU9fIYUabbXQpkdbHSWbctU7vkOs8jKNlzdgr9dMi6zrElJ_XAKfyAZ52YnOJ8E8"
              alt="Expansive brutalist mansion in Hidden Hills"
              fill
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
            />
          </div>
          <div className="flex justify-between items-start">
            <div className="max-w-md">
              <h3 className="font-headline text-5xl mb-4">HIDDEN HILLS</h3>
              <p className="text-secondary leading-relaxed">A monolithic residence that merges indoor and outdoor living through seamless glass transitions and tectonic materiality.</p>
            </div>
            <div className="text-right">
              <span className="block text-[0.75rem] font-bold tracking-widest uppercase">8,400 SQ FT</span>
              <span className="block text-[0.75rem] text-secondary tracking-widest uppercase">COMPLETED 2023</span>
            </div>
          </div>
        </FadeIn>

        {/* Bel Air */}
        <FadeIn className="md:col-span-4 flex flex-col gap-6 md:mt-32 group" delay={0.2}>
          <div className="aspect-[3/4] overflow-hidden bg-surface-container relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCONfIcHYGnZcceumv77USK6BbQzfCYDDBqePC4VBDhxwGRy6RHoBkjdUtsCzxFKNhfziUXacdi7zTAXIOZxDepYgyzb53XTuiHjKYewCtpOw06w7aOwi9Mo_BKcgzR4LYEdF9ze2nAY2rBk1KlEfA9lKnMCIU8AEVroLrpQoCqFNMbuKMucUgZvcHTRtgDGj2DRUKmszzDy6zavx4CHKGDpA8ZzLR7ouJkYplNEZ22Le_JAGkwQzAVawru4Tnu6iB9x6aRyu99Wt8"
              alt="Minimalist pool area of a Bel Air estate"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
            />
          </div>
          <div>
            <h3 className="font-headline text-4xl mb-2">BEL AIR</h3>
            <span className="text-[0.7rem] font-bold tracking-[0.2em] uppercase text-secondary">RENOVATION / 6,500 SQ FT</span>
          </div>
        </FadeIn>

        {/* Inline CTA */}
        <div className="md:col-span-12 py-16 flex justify-center items-center border-y border-outline-variant/20">
          <Link href="/contact" className="group flex items-center gap-8">
            <span className="font-headline text-4xl md:text-6xl italic group-hover:opacity-60 transition-opacity">Ready to build your legacy?</span>
            <div className="bg-primary text-on-primary w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
              <span className="material-symbols-outlined text-3xl">arrow_outward</span>
            </div>
            <span className="text-[0.75rem] font-bold tracking-widest uppercase">INQUIRE NOW</span>
          </Link>
        </div>

        {/* Trousdale */}
        <FadeIn className="md:col-start-2 md:col-span-5 flex flex-col gap-6 group">
          <div className="aspect-square overflow-hidden bg-surface-container relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2O3WxdbDCTsEbTpxQ3v3rPWqzXqdig8NINae2cDmuAa1GJBt1bMk9ba_8-Wc9Ex7nLDe8TkstJ2oZI3NuXWfJa3kiGSr-M_r4OayBg6fhWV6kF0EjS6nkfRdcNqV2uHDp2Wn5at_uAK2TnJv9aKSlsNItcG_DBP7OATJwxz8of_5-74MnLmjrkghzXkmu8K7aXn3zOjnkYknuKBind4telh_5YoYPnwxG6Ow91Ypctn8srnILcNQJp_9rol5vxY6ebMLT24EBSU0"
              alt="Interior of a luxury Trousdale estate"
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
            />
          </div>
          <div>
            <h3 className="font-headline text-4xl mb-2">TROUSDALE</h3>
            <span className="text-[0.7rem] font-bold tracking-[0.2em] uppercase text-secondary">NEW CONSTRUCTION / 5,200 SQ FT</span>
          </div>
        </FadeIn>

        {/* Pacific Palisades */}
        <FadeIn className="md:col-span-6 flex flex-col gap-6 md:mt-[-8rem] group" delay={0.15}>
          <div className="aspect-[4/5] overflow-hidden bg-surface-container relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC17IPxMRwWJLyBiYKYk4YpJf1-nLyptlxpLzrw0RjQwH0UxvlGpoW8XkaSIM4czkNZoH6hTAC7fzKZZWtFZIEPSd1YpLgRCEYb6lYXifgG0ukpPW0z2SN6TYMXUALveL-viGa4rGE4-gRSp--txwy5dQ8ch4QNjP8qFcI0k4Meff-_U1ZSxU8XvyQpM8X6bCV1KwOth_6zgiJGik97bv8XNQzTw1gwmaz0PF0K5CX98Pu2H5dANJUPpJOj7lseOhCrZULdNzWQ2L4"
              alt="Modern architectural house in Pacific Palisades"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
            />
          </div>
          <div>
            <h3 className="font-headline text-4xl mb-2">PALISADES</h3>
            <span className="text-[0.7rem] font-bold tracking-[0.2em] uppercase text-secondary">ESTATE / 9,100 SQ FT</span>
          </div>
        </FadeIn>
      </section>

      {/* Archives */}
      <section className="bg-surface-container-low py-32 px-8">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between mb-20 gap-8">
            <TextReveal>
              <h2 className="font-headline text-5xl md:text-7xl">
                <span className="reveal-line block overflow-hidden">Archives</span>
                <span className="reveal-line block overflow-hidden">2020&mdash;2024</span>
              </h2>
            </TextReveal>
            <FadeIn className="max-w-xs md:text-right" delay={0.3}>
              <p className="text-secondary text-[0.875rem] uppercase tracking-widest leading-loose">
                A chronological record of our architectural evolution and
                structural exploration.
              </p>
            </FadeIn>
          </div>
          <FadeIn stagger={0.08}>
            <div className="space-y-0">
              {ARCHIVE_PROJECTS.map((project, i) => (
                <div
                  key={project.name}
                  className={`grid grid-cols-2 md:grid-cols-12 py-8 border-t ${i === ARCHIVE_PROJECTS.length - 1 ? "border-b" : ""} border-outline-variant/30 group hover:bg-surface-bright transition-colors px-4`}
                >
                  <div className="md:col-span-2 text-[0.75rem] font-medium text-secondary">{project.year}</div>
                  <div className="md:col-span-5 font-headline text-2xl group-hover:translate-x-4 transition-transform">{project.name}</div>
                  <div className="hidden md:block md:col-span-3 text-[0.75rem] tracking-widest text-secondary uppercase">{project.type}</div>
                  <div className="text-right md:col-span-2 text-[0.75rem] tracking-widest uppercase">{project.location}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
