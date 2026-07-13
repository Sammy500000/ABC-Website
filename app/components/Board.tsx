"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import { useOutsideClick } from "../hooks/use-outside-click";
import { X, Linkedin, Users, Facebook, Twitter, Instagram } from "lucide-react";

export function Board() {
  const [active, setActive] = useState<(typeof cards)[number] | boolean | null>(
    null
  );
  const [mounted, setMounted] = useState(false);
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const justOpenedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(false);
      }
    }

    if (active && typeof active === "object") {
      document.body.style.overflow = "hidden";
      justOpenedRef.current = true;
      setTimeout(() => {
        justOpenedRef.current = false;
      }, 0);
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(
    ref,
    () => {
      if (justOpenedRef.current) {
        return;
      }
      setActive(null);
    },
    Boolean(active && typeof active === "object")
  );

  const layout = [3, 4, 4];
  const rows: Array<typeof cards> = [];
  {
    let start = 0;
    for (const count of layout) {
      rows.push(cards.slice(start, start + count));
      start += count;
    }
  }

  return (
    <>
      {mounted
        ? createPortal(
          <AnimatePresence>
            {active && typeof active === "object" ? (
              <div className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto p-4 md:p-10">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[1000] h-full w-full bg-[#0B1015]/80 backdrop-blur-sm"
                />

                <motion.div
                  key={`modal-${(active as any)?.title}-${id}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
                  layoutId={`card-${(active as any)?.title}-${id}`}
                  ref={ref}
                  className="relative z-[1010] w-full max-w-[500px] max-h-[90vh] flex flex-col glass-panel rounded-3xl overflow-hidden shadow-2xl"
                >
                  <motion.div layoutId={`image-${(active as any)?.title}-${id}`}>
                    <img
                      src={(active as any)?.src}
                      alt={(active as any)?.title}
                      className="w-full h-80 object-cover object-top"
                    />
                  </motion.div>

                  <button
                    className="absolute top-4 right-4 z-[1020] flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 transition-colors group"
                    onClick={() => setActive(null)}
                    aria-label="Close"
                  >
                    <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                  </button>

                  <div className="flex flex-col flex-1 overflow-hidden bg-[#090e13] relative">
                    <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-primary/10 blur-[60px] rounded-full pointer-events-none" />

                    <div className="flex justify-between items-start gap-4 p-8 pb-4" style={{ margin: "5px" }}>
                      <div className="space-y-1">
                        <motion.h3
                          layoutId={`title-${(active as any)?.title}-${id}`}
                          className="font-heading font-bold text-2xl text-white tracking-wide"
                        >
                          {(active as any)?.title}
                        </motion.h3>
                        <motion.p
                          layoutId={`description-${(active as any)?.description}-${id}`}
                          className="text-primary font-medium tracking-wide uppercase text-sm"
                        >
                          {(active as any)?.description}
                        </motion.p>
                      </div>

                      <motion.a
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        href={(active as any)?.ctaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center h-12 w-12 rounded-full border border-primary/30 bg-primary/10 hover:bg-primary/20 hover:border-primary/50 hover:shadow-[0_0_15px_rgba(0,242,254,0.4)] text-primary shrink-0 transition-all duration-300"
                        aria-label="Connect on LinkedIn"
                      >
                        <Linkedin size={20} />
                      </motion.a>
                    </div>

                    <div className="px-8 pb-8 overflow-y-auto hide-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden" style={{ marginTop: "5px", marginLeft: "10px", marginBottom: "10px", marginRight: "10px" }}>
                      <motion.div
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-slate-300 text-base leading-relaxed space-y-4"
                      >
                        {typeof (active as any)?.content === "function"
                          ? (active as any)?.content()
                          : (active as any)?.content}
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </div>
            ) : null}
          </AnimatePresence>,
          document.body
        )
        : null}

      <section className="w-full flex justify-center mt-12 overflow-hidden relative">
        {/* Background decorative effects */}
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full translate-y--1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="w-full max-w-6xl px-6 relative z-10">
          <div className="text-center mb-16" style={{ marginTop: "20px", marginBottom: "20px" }}>
            <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-full mb-6 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
              <Users className="text-primary w-6 h-6" />
            </div>
            <h2 className="text-5xl md:text-6xl font-heading font-bold text-white mb-4 tracking-widest" style={{ marginBottom: "10px" }}>
              MEET THE <span className="text-gradient">BOARD</span>
            </h2>
            <p className="text-slate-400 font-sans text-lg mx-auto">
              The passionate minds driving innovation and excellence in biotechnology at Vellore Institute of Technology.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pb-20" style={{ marginTop: "50px", marginBottom: "50px" }}>
            {cards.map((card, idx) => (
              <motion.div
                layoutId={`card-${card.title}-${id}`}
                key={card.title}
                onClick={() => setActive(card)}
                className="group flex flex-col pt-6 px-6 pb-0 bg-[#1c2128] rounded-[2px] cursor-pointer hover:bg-[#222831] border border-white/5 transition-colors duration-300 relative overflow-hidden h-[380px] md:h-[420px]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
              >
                <div className="flex justify-between items-start mb-6 z-10" style={{ margin: "5px" }}>
                  <div className="flex flex-col text-left">
                    <motion.p
                      layoutId={`description-${card.description}-${id}`}
                      className="text-[#1e90ff] font-medium text-[11px] mb-1.5 uppercase tracking-wider"
                    >
                      {card.description}
                    </motion.p>
                    <motion.h3
                      layoutId={`title-${card.title}-${id}`}
                      className="font-heading font-bold text-white text-lg tracking-wide"
                    >
                      {card.title}
                    </motion.h3>
                  </div>
                  <div className="flex items-center gap-3 text-slate-400 mt-1">
                    <Facebook size={14} className="hover:text-white transition-colors" />
                    <Twitter size={14} className="hover:text-white transition-colors" />
                    <Instagram size={14} className="hover:text-white transition-colors" />
                  </div>
                </div>

                <motion.div layoutId={`image-${card.title}-${id}`} className="w-full mt-auto bg-[#e5e5e5] flex-1 overflow-hidden relative">
                  <img
                    src={card.src}
                    alt={card.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const cards = [
  {
    description: "Chairperson",
    title: "Afnan Kausar Rahman",
    src: "Board/afnan.webp",
    ctaText: "Connect",
    ctaLink: "https://www.linkedin.com/",
    content: () => {
      return (
        <p>
          Meet the ultimate multitasker and the captain of our ship: steering us through every challenge with a clear vision and mission. A dedicated and disciplined individual, he gracefully balances research and organisational work of the club, all while staying ten steps ahead with biotech-savvy foresight. With strong analytical skills, a structured approach, and a knack for making things happen, he juggles responsibilities like a pro, always ensuring the team achieves its best. Lowkey a workaholic (jk) and our very own Harry Potter doppelgänger, he leads with composure, listens with intent, and guides with steady commitment, making him the driving force behind every success we accomplish together.
        </p>
      );
    },
  },
  {
    description: "Vice Chairperson",
    title: "Arooshi Sethi",
    src: "Board/arooshi.webp",
    ctaText: "Connect",
    ctaLink: "https://www.linkedin.com/",
    content: () => {
      return (
        <p>
          She’s the calm in the storm, the glue in the chaos, and the steady hand in the madness; always composed, dependable, and ready to take charge. Skilled in conflict resolution and decision-making, she finds balance where others don’t see any. A creative genius and problem-solving wizard, she manages to grind hard while still keeping the vibes alive, effortlessly blending responsibility with fun. Reliable, brilliant, and well-rounded, she ensures academic and organisational goals are met with precision, while her intelligence, composure, and positivity keep the club running smoothly and the energy immaculate.
        </p>
      );
    },
  },
  {
    description: "Secretary",
    title: "Rogini Varshini",
    src: "Board/rogini.webp",
    ctaText: "Connect",
    ctaLink: "https://www.linkedin.com/",
    content: () => {
      return (
        <p>
          Meet our very own SheEO: the Perfectionist, the Powerhouse, the Shooting Star. Hardworking, intelligent, and fiercely reliable, she’s the definition of girlboss energy, always in control and always delivering with precision and efficiency. She speaks through her work—turning mission impossible into mission accomplished with focus, determination, and sharp solutions. Calm under pressure and multi-talented, she balances everything with grace, effortlessly managing multiple responsibilities while making it all look easy. Dynamic and dedicated, she’s the shining star who keeps everything on track and inspires everyone around her.
        </p>
      );
    },
  },
  {
    description: "Co-Secretary",
    title: "Ramani Srinivasan",
    src: "Board/ramani.webp",
    ctaText: "Connect",
    ctaLink: "https://www.linkedin.com/",
    content: () => {
      return (
        <p>
          He’s the human embodiment of a Chill Pill—the composed and approachable presence who vibes through life like a Zen Master while still achieving endlessly. His calm demeanour, patience, and sense of humour create a positive, welcoming environment where everyone feels at ease. Balancing a relaxed outlook with a strong sense of responsibility, he’s the butterfly effect in action; not chasing success, just enjoying the ride, and somehow making everything fall into place. Cool, funny, and effortlessly engaging, he’s both an entertainer and a dependable team player, dropping unexpected bangers when it matters most while keeping the spirit, the vibes, and the dedication alive.
        </p>
      );
    },
  },
  {
    description: "Events Head",
    title: "Shrijan Kashyap",
    src: "Board/shrijan.webp",
    ctaText: "Connect",
    ctaLink: "https://www.linkedin.com/",
    content: () => {
      return (
        <p>
          She’s the club’s very own creative powerhouse; the human Pinterest board, pop culture expert, and dynamic mind behind some of our most unforgettable events. With her innovative ideas, strong sense of aesthetics, and trend-savvy outlook, she brings a unique perspective that makes every project bigger, brighter, and more impactful. A true Swiftie, Barbiecore enthusiast, and resident fashionista, she infuses everything with bubbly, unstoppable, pink-powered energy while ensuring that events are executed with precision and flair. Fun, resourceful, and endlessly imaginative, she’s not just the spark but the whole fire that keeps our club lit.
        </p>
      );
    },
  },
  {
    description: "Research Head",
    title: "Oviya Sundar",
    src: "Board/oviya.webp",
    ctaText: "Connect",
    ctaLink: "https://www.linkedin.com/",
    content: () => {
      return (
        <p>
          Meet our Innovator-in-Chief: an extraordinary blend of analytical precision and creative vision. A true powerhouse of research, workshops, and hackathons, she turns challenges into opportunities, crafting new ideas with both logic and flair. She has a remarkable gift for making science engaging and accessible, designing interactive concepts that draw people in and spark curiosity. With her calm and methodical approach, she ensures excellence in everything she undertakes. Sharp, passionate, and endlessly inventive, she is the calm yet unstoppable force that drives innovation and keeps the team thriving.
        </p>
      );
    },
  },
  {
    description: "Finance Head",
    title: "Sruthi Kumaran",
    src: "Board/sruthi.webp",
    ctaText: "Connect",
    ctaLink: "https://www.linkedin.com/",
    content: () => {
      return (
        <p>
          She’s the Deal Maker, the Silent Powerhouse, and the brain behind the operation. Whether it’s securing sponsorships, managing budgets, or solving complex problems, she handles it all with foresight and efficiency. A relentless achiever who works in the background, she transforms challenges into solutions. Dependable yet dynamic, she defines what it means to be a true hustler, delivering excellence, offering support, and ensuring that everything falls seamlessly into place.
        </p>
      );
    },
  },
  {
    description: "Outreach Head",
    title: "Iraiyanbu M",
    src: "Board/iraiyanbu.webp",
    ctaText: "Connect",
    ctaLink: "https://www.linkedin.com/",
    content: () => {
      return (
        <p>
          He is a skilled a creative master whose technical expertise and sharp eye for aesthetics transform raw ideas into polished, impactful content. With impressive editing skills, unique vision, and meticulous precision, he ensures that every reel, transition, and frame stands out with cinematic brilliance. Organised, composed, and clear-headed, he thrives on clean execution and creativity, letting his work speak louder than words. A quiet genius and calm strategist, he consistently delivers results that set a high standard, making him the mastermind behind the screens and a true force of perfection.
        </p>
      );
    },
  },
  {
    description: "Design Head",
    title: "Oishee Shown",
    src: "Board/oishee.webp",
    ctaText: "Connect",
    ctaLink: "https://www.linkedin.com/",
    content: () => {
      return (
        <p>
          She is Our Very Own Sunshine Scribbler: a highly creative and enthusiastic individual whose dedication and imagination consistently elevate every project she touches. The Picasso of the group, she radiates bubbly energy, boundless enthusiasm, and a clear vision that transforms ideas into brilliance. With a natural knack for design and innovation, she constantly brings fresh, out-of-the-box perspectives that push the team’s work to the next level. A true team player - always supportive, encouraging, and making hard work look effortless.
        </p>
      );
    },
  },
  {
    description: "Editorial Head",
    title: "Amritha A S",
    src: "Board/amritha.webp",
    ctaText: "Connect",
    ctaLink: "https://www.linkedin.com/",
    content: () => {
      return (
        <p>
          Meet The Wordsmith Extraordinaire - a versatile individual whose mastery of language gives our club its voice. The mind behind some of our best writings, she has an uncanny ability to turn thoughts into perfectly woven words. Sharp, diligent, and endlessly creative, she brings clarity, vision, and innovation to every project, consistently raising the standard and transforming ideas into masterpieces. A true all-rounder and force of talent, she doesn’t just contribute—she inspires, shapes, and elevates everything she touches.
        </p>
      );
    },
  },
  {
    description: "Creative Head",
    title: "Akshita Sriram",
    src: "Board/akshita.webp",
    ctaText: "Connect",
    ctaLink: "https://www.linkedin.com/",
    content: () => {
      return (
        <p>
          Meet the Cheerleader, the one who radiates good vibes and turns every moment into a masterpiece. With a charm that’s effortlessly magnetic and creativity that overflows, she’s the glue that brings people together and makes everyone feel like they belong. Enthusiastic, dynamic, and endlessly expressive, she thrives in every space: dropping genius ideas, hyping everyone up, and adding her own fire. Adorable, vibrant, and impossible not to love, she makes everything ten times more fun, and let’s be real, no one is more pookie than her.
        </p>
      );
    },
  },
];
