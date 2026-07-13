import Link from "next/link";
import { Instagram, Mail, Globe, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#070b0e] pt-16 pb-8 overflow-hidden z-10">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[150px] bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto  px-6 md:px-8 relative" style={{ margin: "10px", marginTop: "15px", marginBottom: "20px" }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12" style={{ marginBottom: "20px" }}>
          {/* Brand Col */}
          <div className="lg:col-span-2 pr-0 md:pr-12">
            <div className="flex items-center gap-4 mb-6">
              <img
                src="/ABCbluelogobbg1(1).png"
                alt="Alpha Bio Cell"
                className="h-10 w-auto object-contain"
              />
              <span className="text-2xl font-heading font-bold text-white tracking-widest text-gradient">
                AlphaBioCell
              </span>
            </div>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-sm mb-8" style={{ marginTop: "5px", marginBottom: "10px", marginLeft: "5px" }}>
              The technical club that innovates at the intersection of biology and
              technology. We explore the limitless opportunities biology offers
              across scientific domains at Vellore Institute of Technology.
            </p>
            <div className="flex gap-4" style={{ marginLeft: "5px" }}>
              <a
                href="https://www.instagram.com/alphabiocell/"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,242,254,0.3)] bg-white/5"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="mailto:alphabiocell@gmail.com"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,242,254,0.3)] bg-white/5"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              <a
                href="https://vit.ac.in"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,242,254,0.3)] bg-white/5"
                aria-label="VIT Website"
              >
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-medium text-sm mb-6 flex items-center gap-2 uppercase tracking-wide" style={{ marginBottom: "10px" }}>
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Explore
            </h4>
            <ul className="space-y-3" style={{ marginLeft: "8px" }}>
              {["Home", "Events", "Board", "AlphaForge"].map((item) => (
                <li key={item}>
                  <Link
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-slate-400 text-sm hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-3"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Affiliation */}
          <div>
            <h4 className="text-white font-heading font-medium text-sm mb-6 flex items-center gap-2 uppercase tracking-wide" style={{ marginBottom: "10px" }}>
              <span className="w-2 h-2 rounded-full bg-accent"></span>
              Affiliation
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400 text-xs md:text-sm leading-relaxed">
                <MapPin className="text-accent shrink-0 mt-0.5" size={16} style={{ marginTop: "5px" }} />
                <span>
                  Vellore Institute of Technology<br />
                  Vellore, Tamil Nadu, 632014
                </span>
              </li>
              <li style={{ marginLeft: "3px", marginTop: "5px" }}>
                <a
                  href="https://vit.ac.in/campuslife/studentswelfare"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors group"
                >
                  <ExternalLink size={14} className="group-hover:text-primary" />
                  Student Welfare Office
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} AlphaBioCell. All rights reserved.
          </p>
          <div className="text-slate-500 text-sm flex gap-6">
            <span className="hover:text-slate-300 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
