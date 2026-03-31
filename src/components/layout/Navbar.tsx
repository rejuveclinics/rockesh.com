"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/projects", label: "Projects" },
  { href: "/why", label: "Why" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === "/";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
      isHome
        ? "bg-surface/60 backdrop-blur-2xl border-b border-primary/[0.04]"
        : "bg-surface border-b border-primary/10"
    }`}>
      <div className="flex justify-between items-center w-full px-8 py-6 max-w-[1440px] mx-auto">
        <Link href="/" className="text-2xl font-bold tracking-tighter text-primary font-headline">
          ROCKESH
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-12">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link key={link.href} href={link.href}
                className={`text-[0.75rem] font-medium tracking-tight uppercase font-body transition-colors duration-300 ${
                  isActive ? "text-primary border-b border-primary pb-1" : "text-secondary hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* CTA Button */}
        <Link href="/contact"
          className="hidden md:block bg-primary text-on-primary px-8 py-3 text-[0.75rem] font-medium tracking-widest uppercase hover:opacity-90 transition-opacity"
        >
          GET IN TOUCH
        </Link>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-primary" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          <span className="material-symbols-outlined">{mobileOpen ? "close" : "menu"}</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-t border-primary/10 px-8 py-8 space-y-6">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
                className={`block text-[0.75rem] font-medium tracking-tight uppercase font-body ${isActive ? "text-primary" : "text-secondary"}`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/contact" onClick={() => setMobileOpen(false)}
            className="block bg-primary text-on-primary px-8 py-3 text-[0.75rem] font-medium tracking-widest uppercase text-center"
          >
            GET IN TOUCH
          </Link>
        </div>
      )}
    </nav>
  );
}
