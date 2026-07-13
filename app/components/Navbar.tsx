"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Events", href: "/events" },
    { name: "Board", href: "/board" },
    { name: "AlphaForge", href: "/alphaforge" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${scrolled ? "py-3 glass" : "py-5 bg-transparent"
        }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between" style={{ marginLeft: "5px" }}>
        {/* Logos */}
        <Link href="/" className="flex items-center gap-4 z-50 group">
          <img
            src="/ABCbluelogobbg1(1).png"
            alt="Alpha Bio Cell"
            className="h-10 w-auto object-contain drop-shadow-[0_0_8px_rgba(0,242,254,0.4)] transition-transform duration-300 group-hover:scale-105"
          />
          <div className="w-[1px] h-8 bg-white/20" />
          <img
            src="/vit_white(1).png"
            alt="VIT Logo"
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative font-medium text-[13px] tracking-wider uppercase transition-colors duration-300 hover:text-primary ${isActive ? "text-primary" : "text-slate-300"
                  }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 w-full h-[2px] bg-gradient-to-r from-primary to-accent shadow-[0_0_8px_rgba(0,242,254,0.8)] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden z-50 text-slate-200 hover:text-primary transition-colors focus:outline-none"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Navigation Dropdown */}
        <div
          className={`fixed inset-0 bg-[#0B1015]/95 backdrop-blur-xl z-40 transition-all duration-500 flex flex-col items-center justify-center md:hidden ${open ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
        >
          <div className="flex flex-col gap-8 items-center text-center">
            {navLinks.map((link, i) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-3xl font-heading font-medium tracking-wider transition-all duration-300 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    } ${isActive ? "text-primary text-gradient drop-shadow-[0_0_10px_rgba(0,242,254,0.5)]" : "text-slate-200 hover:text-white"}`}
                  style={{ transitionDelay: `${i * 100 + 100}ms` }}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
