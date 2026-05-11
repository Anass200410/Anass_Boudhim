import React from "react";
import { motion } from "framer-motion";
import { 
  FaJava, FaPython, FaDatabase, FaGitAlt, FaDocker, FaLinkedin, FaGithub, FaTerminal ,FaReact
} from "react-icons/fa";
import { 
  SiSpringboot, SiFlask, SiPostman, SiRender, SiNetlify, SiJavascript, SiTailwindcss, SiPostgresql, SiMongodb ,SiTypescript
} from "react-icons/si";
import { ArrowRight } from "lucide-react";

const ACCENT_COLOR = "#8dff8b"; 

void motion;

const Reveal = ({ children, width = "fit-content", delay = 0.25 }) => {
  return (
    <div style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 15 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }} 
        transition={{ duration: 0.5, delay: delay + 0.1 }}
      >
        {children}
      </motion.div>

      <motion.div
        variants={{
          hidden: { left: 0 },
          visible: { left: "100%" },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeIn", delay: delay }}
        style={{
          position: "absolute",
          top: 4,
          bottom: 4,
          left: 0,
          right: 0,
          background: ACCENT_COLOR,
          zIndex: 20,
        }}
      />
    </div>
  );
};

const SKILLS = [
  { name: "TypeScript" }, { name: "Java" }, { name: "Spring Boot" },
  { name: "Python" }, { name: "Flask" }, { name: "Reactjs" },
  { name: "AI & Data Science" }, { name: "JavaScript" },
  { name: "React Native" }, { name: "C# " }, { name: ".NET" },
  { name: "TailwindCss" }, { name: "ML" }, { name: "MongoDB" },{ name: "Kotlin" }
];

const TOOLS = [
  { name: "Docker" }, { name: "Git" }, { name: "Postman" },
  { name: "Render" }, { name: "Netlify" }, { name: "Linux/Terminal" },
];

// Badge mis à jour pour correspondre à l'échelle 24px (padding et font-size augmentés)
const Badge = ({ name }) => (
  <motion.div
    whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.1)", color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}
    className="px-6 py-2.5 rounded-full border border-zinc-800 bg-[#161616] text-zinc-300 text-[18px] transition-all cursor-default font-light tracking-wide"
    style={{ fontFamily: 'Montserrat, sans-serif' }}
  >
    <span>{name}</span>
  </motion.div>
);

export default function AboutAnass() {
  const fontStack = `Montserrat, "Montserrat Fallback", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif`;

  return (
    <section 
      id="about" 
      className="min-h-screen bg-[#0e0e0e] text-zinc-400 p-8 md:p-20 selection:bg-zinc-500/30"
      style={{ fontFamily: fontStack }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap');`}
      </style>

      <div className="max-w-6xl mx-auto">
        
        <div className="mb-24">
          <Reveal width="100%" delay={0.1}>
            <h1 className="text-6xl md:text-8xl font-black text-zinc-100 tracking-tighter">
              About<span style={{ color: ACCENT_COLOR }}>.</span>
            </h1>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-12 gap-20">
          
          {/* COLONNE GAUCHE */}
          <div className="lg:col-span-7 space-y-12">
            <div className="flex items-start gap-6 border-l-2 border-zinc-800 pl-6 py-2">
              <div 
                className="mt-2 p-2 rounded-lg bg-zinc-900/50 border border-zinc-700/50 backdrop-blur-sm flex items-center justify-center min-w-[32px]"
                style={{ boxShadow: `0 0 15px ${ACCENT_COLOR}20` }}
              >
                <span className="font-black text-[14px]" style={{ color: ACCENT_COLOR }}>!</span>
              </div>

              <div className="space-y-5">
                <Reveal delay={0.2}>
                  <h2 
                    className="font-bold tracking-tight text-zinc-100"
                    style={{ fontSize: 'clamp(26px, 5vw, 42px)', lineHeight: '1.1' }}
                  >
                    Anass Boudhim
                  </h2>
                </Reveal>

                <Reveal delay={0.3}>
                  <p 
                    className="leading-relaxed font-light text-zinc-300 max-w-3xl"
                    style={{ fontSize: '20px' }}
                  >
                    Software Engineer & <span style={{ color: ACCENT_COLOR }} className="font-semibold italic">Full-Stack Developer</span> Specialized in Backend Architecture and Artificial Intelligence.
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="space-y-8 leading-relaxed font-light text-zinc-300" style={{ fontSize: '20px' }}>
              <Reveal delay={0.4}>
                <p>
                  Passionate about solving complex problems, I design robust applications 
                  using the <span className="text-zinc-100 font-normal">Java/Spring Boot</span> ecosystem for the backend, 
                  while integrating data analysis capabilities with <span className="text-zinc-100 font-normal">Python</span>.
                </p>
              </Reveal>
              <Reveal delay={0.5}>
                <p>
                  My approach to <span className="text-zinc-100 font-normal">Data Science</span> and AI allows me to design 
                  intelligent, automated, and scalable solutions that turn raw data into actionable insights.
                </p>
              </Reveal>
              <Reveal delay={0.6}>
                <p>
                  I'm always looking for new challenges and opportunities to learn and grow as a developer.
                </p>
              </Reveal>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-10">
              <Reveal delay={0.7}>
                <a 
                  href="#contact"
                  className="flex items-center gap-3 font-bold uppercase tracking-[0.25em] group cursor-pointer no-underline"
                  style={{ fontSize: '14px', color: ACCENT_COLOR }}
                >
                  <span className=" text-white"> {/* CORRECTION : Texte en blanc */}
                    My links
                    <span 
                      className="absolute -bottom-1 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full"
                      style={{ backgroundColor: ACCENT_COLOR }}
                    ></span>
                  </span>
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300 ease-out" />
                </a>
              </Reveal>

              <div className="hidden md:block h-6 w-[1px] bg-zinc-800"></div>

              <div className="flex items-center gap-6">
                {[
                  { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/anass-boudhim-6aaab3270/" },
                  { icon: <FaGithub />, link: "https://github.com/Anass200410" },
                ].map((item, i) => (
                  <motion.a 
                    key={i} 
                    href={item.link}
                    target="_blank"
                    whileHover={{ y: -4, color: ACCENT_COLOR, filter: `drop-shadow(0 0 8px ${ACCENT_COLOR}40)` }}
                    className="text-zinc-500 transition-all"
                  >
                    {React.cloneElement(item.icon, { size: 26 })}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* COLONNE DROITE : SKILLS & TOOLS */}
          <div className="lg:col-span-5 space-y-16">
            <div>
              <Reveal delay={0.2}>
                <div className="flex items-center gap-4 mb-10">
                  <div className="text-zinc-500"><FaTerminal size={20}/></div>
                  <h3 className="text-[14px] uppercase tracking-[0.4em] font-black text-zinc-100">Use at work</h3>
                </div>
              </Reveal>
              <div className="flex flex-wrap gap-3"> {/* Gap augmenté pour badges plus gros */}
                {SKILLS.map((skill, i) => (
                  <Badge key={i} name={skill.name} />
                ))}
              </div>
            </div>

            <div>
              <Reveal delay={0.4}>
                <div className="flex items-center gap-4 mb-10">
                  <div style={{ color: ACCENT_COLOR, fontSize: '20px' }}>●</div>
                  <h3 className="text-[14px] uppercase tracking-[0.4em] font-black text-zinc-100">Tools</h3>
                </div>
              </Reveal>
              <div className="flex flex-wrap gap-4">
                {TOOLS.map((tool, i) => (
                  <Badge key={i} name={tool.name} />
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
