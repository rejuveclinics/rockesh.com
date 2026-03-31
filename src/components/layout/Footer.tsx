import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-primary/10 py-20 px-8">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <span className="text-3xl font-bold font-headline mb-8 block">ROCKESH</span>
          <p className="text-[0.75rem] uppercase font-body tracking-widest text-secondary">
            Mastery in Residential Development
          </p>
          <div className="text-[0.75rem] text-secondary font-body mt-12 uppercase tracking-widest">
            &copy; 2024 ROCKESH. ALL RIGHTS RESERVED.
          </div>
        </div>
        <div className="flex flex-col space-y-4">
          <h4 className="text-[0.75rem] uppercase font-body tracking-widest font-bold mb-4">Operations</h4>
          <Link href="/what-we-do" className="text-[0.75rem] uppercase font-body tracking-widest text-secondary hover:text-primary transition-colors">What We Do</Link>
          <Link href="/projects" className="text-[0.75rem] uppercase font-body tracking-widest text-secondary hover:text-primary transition-colors">Projects</Link>
          <Link href="/why" className="text-[0.75rem] uppercase font-body tracking-widest text-secondary hover:text-primary transition-colors">Why</Link>
        </div>
        <div className="flex flex-col space-y-4">
          <h4 className="text-[0.75rem] uppercase font-body tracking-widest font-bold mb-4">Legal</h4>
          <span className="text-[0.75rem] uppercase font-body tracking-widest text-secondary hover:text-primary transition-colors cursor-pointer">Technical Specifications</span>
          <span className="text-[0.75rem] uppercase font-body tracking-widest text-secondary hover:text-primary transition-colors cursor-pointer">Privacy Policy</span>
          <Link href="/contact" className="text-[0.75rem] uppercase font-body tracking-widest text-secondary hover:text-primary transition-colors">Contact</Link>
        </div>
        <div className="flex flex-col space-y-4">
          <h4 className="text-[0.75rem] uppercase font-body tracking-widest font-bold mb-4">Newsletter</h4>
          <div className="flex border-b border-primary/20 pb-2">
            <input className="bg-transparent border-none focus:ring-0 text-[0.75rem] font-body w-full p-0 placeholder:text-outline-variant" placeholder="EMAIL ADDRESS" type="email" />
            <button className="material-symbols-outlined text-primary" aria-label="Subscribe">arrow_forward</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
