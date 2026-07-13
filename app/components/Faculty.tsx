"use client";

import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";

export default function Faculty() {
  const facultyMembers = [
    {
      name: "Dr. Ramesh Pathy Manian",
      role: "Professor Grade I, Department of Biotechnology",
      image: "/Faculty/RameshPathySir.webp",
      bio: "Dr. Ramesh Pathy Manian, Professor in the School of Biosciences and Technology, serves as the Faculty Coordinator of our club. With 18 years of academic experience and specialised expertise in Biocatalysts and Biofuels, he shares invaluable technical, academic, and professional support to our members. His mentorship ensures that the club's activities are smooth, and his encouragement motivates the club to pursue its goals with confidence. We’re deeply grateful for his tireless contributions.",
    },
    {
      name: "Dr. Suthindiran K",
      role: "Head of Department, Bio-Medical Sciences",
      image: "/Faculty/SuthindiranSir.webp",
      bio: "Dr. Suthindiran K, Head of the Department of Bio-Medical Sciences, is the Faculty Coordinator of our club. Holding a Master’s in Biotechnology and Microbiology and a Doctorate in Marine Biotechnology, along with 15 years of teaching experience, he specialises in Marine Biotechnology, Microbial Diversity, and Metagenomics. Through his mentorship, members get constant academic and professional insights, and his involvement ensures that the club’s progress is steadfast. We extend our sincere gratitude for his presence in this club.",
    },
  ];

  return (
    <section className="relative pt-24 pb-12 bg-[#0B1015] overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary/10 blur-[120px] rounded-full translate-y--1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="mx-auto px-6 md:px-12 relative z-10" style={{ marginTop: "30px", marginLeft: "50px", marginRight: "50px", marginBottom: "50px" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-full mb-6 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
            <GraduationCap className="text-primary w-6 h-6" />
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Faculty <span className="text-gradient">Advisors</span>
          </h2>
          <p className="text-slate-400 mx-auto text-base" style={{ marginTop: "2px", marginBottom: "10px", marginLeft: "30px", marginRight: "30px" }}>
            Guiding our journey with decades of academic excellence and industry expertise in the world of Biotechnology.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10" style={{ marginTop: "20px", marginLeft: "20px", marginRight: "20px" }}>
          {facultyMembers.map((faculty, index) => (
            <motion.div
              key={faculty.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass p-8 rounded-3xl flex flex-col md:flex-row gap-8 items-start group hover:border-primary/30 transition-colors duration-500 relative overflow-hidden"

            >
              {/* Subtle hover gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="shrink-0 relative">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden relative z-10 border-2 border-white/10 shadow-xl group-hover:border-primary/50 transition-colors duration-500" style={{ marginTop: "10px", marginLeft: "10px" }}>
                  <img
                    src={faculty.image}
                    alt={faculty.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                {/* Image Glow */}
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-2xl transform scale-90 translate-y-4 -z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="relative z-10 flex-1" style={{ margin: "10px", marginLeft: "0px" }}>
                <h3 className="text-xl md:text-2xl font-bold font-heading text-white mb-2 group-hover:text-primary transition-colors duration-300">
                  {faculty.name}
                </h3>
                <p className="text-xs md:text-sm font-medium text-accent mb-3 tracking-wide">
                  {faculty.role}
                </p>
                <p className="text-slate-300 text-xs md:text-sm leading-relaxed" style={{ marginTop: "10px" }}>
                  {faculty.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
