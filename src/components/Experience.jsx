import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { MapPin, Calendar, BookOpen, BrainCircuit } from "lucide-react";

const ACCENT_COLOR = "rgb(141, 255, 139)";

void motion;

const TextReveal = ({ children, delay = 0 }) => {
  return (
    <div className="relative overflow-hidden inline-block">
      <motion.div
        initial={{ x: "-100%" }}
        whileInView={{ x: "101%" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1], delay }}
        className="absolute inset-0 z-20"
        style={{ background: ACCENT_COLOR }}
      />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay + 0.3 }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const EXPERIENCES = [
  {
    company: "FST Gueliz",
    role: "Master’s in AI & Data Science",
    date: "2025 - Present",
    location: "Marrakech, Morocco",
    description: "Advanced research in Machine Learning, Deep Learning, and Big Data pipelines. Focusing on predictive modeling and scalable AI architectures.",
    tech: ["Python", "TensorFlow", "Pandas", "ETL", "Big Data"],
    type: "Academic"
  },
  {
    company: "FSTBM",
    role: "Bachelor’s in Computer Engineering",
    date: "2024 - 2025",
    location: "Beni Mellal, Morocco",
    description: "Specialized in software architecture, database design, and system optimization. Developed robust backend solutions using Java ecosystems.",
    tech: ["Java", "Spring Boot", "SQL", "UML", "Docker"],
    type: "Engineering"
  },
  {
    company: "FSTBM",
    role: "DEUST in Mathematics & Computer Science",
    date: "2022 - 2024",
    location: "Beni Mellal, Morocco",
    description: "Built a rigorous foundation in algorithms and scientific computing. Mastered core concepts of logic, linear algebra and data structures.",
    tech: ["Algorithms", "C", "Linear Algebra", "Calculus"],
    type: "Foundational"
  },
  {
    company: "Mhamid 9 High School ",
    role: "Baccalaureate in Physical Sciences ",
    date: "2021 - 2022",
    location: "Marrakech, Morocco",
    description: "Graduated with honors (Mention Bien) focusing on analytical thinking and advanced scientific methodology.",
    tech: ["Physics", "Mathematics", "Methodology"],
    type: "Scientific"
  },
];

const ExperienceItem = ({ exp, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay: index * 0.1 }}
    className="relative pl-8 md:pl-12 pb-20 last:pb-0 group"
  >
    {/* Timeline Dot Indicator */}
    <div className="absolute left-[-5px] top-2 z-10">
      <div className="w-2.5 h-2.5 rounded-full bg-zinc-800 border border-zinc-700 group-hover:bg-[rgb(141,255,139)] group-hover:border-[rgb(141,255,139)] group-hover:shadow-[0_0_15px_rgba(141,255,139,0.5)] transition-all duration-500" />
    </div>

    <div className="flex flex-col gap-4">
      {/* Date & Location Row */}
      <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-500 tracking-widest uppercase">
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/50 border border-zinc-800 text-zinc-300">
          <Calendar size={12} style={{ color: ACCENT_COLOR }} /> {exp.date}
        </span>
        <span className="flex items-center gap-1.5">
          <MapPin size={12} /> {exp.location}
        </span>
      </div>

      {/* Main Content Card */}
      <div className="relative p-8 rounded-3xl bg-zinc-900/20 border border-zinc-800/50 group-hover:bg-zinc-900/40 group-hover:border-zinc-700/50 transition-all duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <TextReveal delay={0.1}>
              <h3 className="text-2xl md:text-4xl font-black text-white leading-tight">
                {exp.role}
              </h3>
            </TextReveal>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-zinc-400 font-medium text-lg">{exp.company}</span>
              <span className="w-1 h-1 rounded-full bg-zinc-700" />
              <span className="text-xs font-bold uppercase tracking-tighter" style={{ color: ACCENT_COLOR }}>
                {exp.type}
              </span>
            </div>
          </div>
          
          <div className="shrink-0 p-3 rounded-2xl bg-zinc-800/30 text-zinc-500 group-hover:text-[rgb(141,255,139)] transition-colors">
            {exp.tech.includes("TensorFlow") ? <BrainCircuit size={32} /> : <BookOpen size={32} />}
          </div>
        </div>

        <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-4xl mb-8 font-light italic">
          "{exp.description}"
        </p>

        {/* Modern Tech Chips */}
        <div className="flex flex-wrap gap-2">
          {exp.tech.map((t, i) => (
            <span 
              key={i} 
              className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-white/5 border border-white/10 text-zinc-400 group-hover:border-[rgb(141,255,139)]/30 group-hover:text-zinc-200 transition-all"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

export default function Experience() {
  const containerRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" ref={containerRef} className="relative min-h-screen bg-[#0e0e0e] py-32 px-6 md:px-20 overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px]  rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-32">
          <div className="max-w-2xl">
            <TextReveal>
              <h2 className="text-6xl md:text-9xl font-black text-white tracking-tighter leading-none mb-6">
                History<span style={{ color: ACCENT_COLOR }}>.</span>
              </h2>
            </TextReveal>
            <p className="text-zinc-500 text-lg font-mono uppercase tracking-widest">
              Journey through engineering & intelligence
            </p>
          </div>
          <div className="h-px bg-zinc-800 flex-grow hidden md:block mb-8 ml-12" />
        </div>

        {/* Timeline Content */}
        <div className="relative">
          {/* Vertical Progress Line */}
          <div className="absolute left-0 top-0 w-px h-full bg-zinc-800" />
          <motion.div 
            style={{ scaleY, originY: 0 }}
            className="absolute left-0 top-0 w-px h-full bg-[rgb(141,255,139)] z-20 shadow-[0_0_15px_rgba(141,255,139,0.5)]"
          />

          <div className="flex flex-col">
            {EXPERIENCES.map((exp, index) => (
              <ExperienceItem key={index} exp={exp} index={index} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
