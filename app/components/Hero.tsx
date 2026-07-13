"use client";

import { motion } from "motion/react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const LottiePlayer = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false }
);

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-8"
            style={{ marginLeft: "10px" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary w-fit shadow-[0_0_15px_rgba(0,242,254,0.15)]">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ marginLeft: "5px" }} />
              <span className="text-sm font-medium tracking-wide uppercase" style={{ margin: "3px" }}>Biotechnology Entrepreneurship Club at VIT</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-heading font-bold leading-tight">
              ALPHA <br />
              <span className="text-gradient">BIO</span> <br />
              CELL
            </h1>

            <p className="text-base md:text-lg text-slate-300 max-w-xl leading-relaxed border-l-4 border-primary/50 pl-8 md:pl-10" style={{ paddingLeft: "5px" }}>
              We believe in tapping into the untapped — exploring the limitless opportunities biology offers across scientific domains. We are the premier technical club innovating at the intersection of biology and technology.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/events" className="group relative px-8 py-3 bg-gradient-to-r from-primary to-accent rounded-full font-semibold text-background overflow-hidden flex items-center gap-2 hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] transition-all duration-300">
                <span className="relative z-10" style={{ margin: "3px", marginRight: "0px" }}>Explore Events</span>
                <ArrowRight size={18} className="relative z-10 transform group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </Link>
              <Link href="/board" className="px-8 py-3 rounded-full font-semibold border border-white/20 hover:bg-white/5 transition-colors duration-300 flex items-center justify-center" >
                <div style={{ margin: "4px" }}>Meet the Board </div>
              </Link>
            </div>
          </motion.div>

          {/* Right Content - Lottie Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center items-center h-[500px]"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-full blur-[80px]" />
            <LottiePlayer
              src="/DNAHelix2.json"
              autoplay
              loop
              style={{ height: "120%", width: "120%", filter: "drop-shadow(0 0 20px rgba(0, 242, 254, 0.6)) drop-shadow(0 0 40px rgba(0, 242, 254, 0.2))" }}
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
