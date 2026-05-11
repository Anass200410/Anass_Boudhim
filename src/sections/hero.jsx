import React, { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import { Mail, Linkedin, Github, ArrowRight, Download } from "lucide-react";
import profileHero from "../images/hh.png";

const ACCENT_COLOR = "rgb(141, 255, 139)";
const ACCENT_GLOW = "rgba(141, 255, 139, 0.15)";
const ACCENT_GLOW_STRONG = "rgba(141, 255, 139, 0.3)";

void motion;

// --- COMPOSANT DE RÉVÉLATION (Reveal Animation) ---
const Reveal = ({ children, width = "fit-content", color = ACCENT_COLOR, delay = 0.25 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const mainControls = useAnimation();
  const slideControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
      slideControls.start("visible");
    }
  }, [isInView, mainControls, slideControls]);

  return (
    <div ref={ref} style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration: 0.5, delay: delay }}
      >
        {children}
      </motion.div>
      <motion.div
        variants={{
          hidden: { left: 0 },
          visible: { left: "100%" },
        }}
        initial="hidden"
        animate={slideControls}
        transition={{ duration: 0.5, ease: "easeIn", delay: delay }}
        style={{
          position: "absolute",
          top: 4,
          bottom: 4,
          left: 0,
          right: 0,
          backgroundColor: color,
          zIndex: 20,
        }}
      />
    </div>
  );
};

// --- COMPOSANT POUR L'EFFET LETTRE PAR LETTRE (Scatter) ---
const ScatterText = ({ text }) => {
  return (
    <span style={{ display: "inline-block" }}>
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          style={{ 
            display: "inline-block", 
            cursor: "pointer",
            whiteSpace: "pre" 
          }}
          whileHover={{
            x: Math.random() * 40 - 20,
            y: Math.random() * 40 - 20,
            rotate: Math.random() * 50 - 25,
            scale: 1.2,
            color: "#fff",
            transition: { type: "spring", stiffness: 300 }
          }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
};

export default function Hero() {
  return (
    <section 
      id="home" 
      className="relative min-h-screen bg-[#0e0e0e] text-white overflow-hidden flex items-center pt-24"
    >
      {/* --- FOND SUBTIL POUR PLUS DE PROFONDEUR --- */}
      <div className="absolute inset-0  pointer-events-none" />

      {/* --- LUMIÈRES D'AMBIANCE --- */}
      <div 
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full blur-[150px] opacity-40 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${ACCENT_GLOW} 0%, transparent 70%)`, top: '-10%', left: '-10%' }}
      />
      <div 
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full blur-[150px] opacity-20 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${ACCENT_GLOW} 0%, transparent 70%)`, bottom: '-20%', right: '-10%' }}
      />
      
      {/* --- HEADER (SOCIALS & RESUME) --- */}
      <div className="absolute top-8 left-6 right-6 lg:left-[calc(5rem+3rem)] lg:right-12 z-50 flex justify-between items-center mt-12 lg:mt-0">
        
        {/* Socials - Glassmorphism */}
        <Reveal delay={0.8}>
          <div className="flex items-center gap-6 px-6 py-3 bg-white/5 border border-white/10 rounded-full backdrop-blur-md shadow-xl">
            <a href="https://www.linkedin.com/in/anass-boudhim-6aaab3270/" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white hover:scale-110 transition-all duration-300">
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/Anass200410" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white hover:scale-110 transition-all duration-300">
              <Github size={20} /> 
            </a>
            <a href="mailto:as.boudhim@gmail.com" className="text-zinc-400 hover:text-white hover:scale-110 transition-all duration-300">
              <Mail size={20} />
            </a>
          </div>
        </Reveal>

        {/* Bouton Resume */}
        <Reveal delay={0.8}>
          <a 
            href="/src/assets/cvAnass.pdf"  
            download="Anass_Boudhim_CV.pdf"
            className="group flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-sm font-medium hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md shadow-lg"
          >
            <span>My Resume</span>
            <Download size={16} className="group-hover:translate-y-[2px] transition-transform" />
          </a>
        </Reveal>
      </div>

      {/* --- CONTENU --- */}
      {/* Modification ici : lg:ml-32 et xl:ml-48 pour pousser le contenu vers la droite */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center lg:ml-32 xl:ml-48">
        
        {/* GAUCHE : TEXTE */}
        <div className="z-20 flex flex-col gap-2">
          
          <Reveal delay={0.2}>
            <h1 className="text-4xl md:text-7xl lg:text-[7.5rem] font-bold tracking-tighter mb-2 leading-[0.9]">
                <span className=" bg-clip-text text-white">
                  Hi, I'm Anass
                </span><br />
            </h1>
          </Reveal>

          <Reveal delay={0.4} color="white">
            <h2 className="text-xl md:text-3xl font-medium mb-6 flex items-center flex-wrap gap-2">
              I'm a{" "}
              <span 
                className="px-4 py-1 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm shadow-inner"
                style={{ color: ACCENT_COLOR }}
              >
                <ScatterText text="Software & AI engineer" />
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.6}>
            <p className="text-lg md:text-xl text-zinc-400 max-w-lg mb-10 leading-relaxed font-light">
                I've spent the last 2 years building and scaling intelligent applications for some 
                pretty cool companies and individuals. Let's build something great.
            </p>
          </Reveal>

          <Reveal delay={0.7}>
            <button 
              onClick={() => {
                window.location.href = "mailto:as.boudhim@gmail.com?subject=Contact%20from%20website&body=Hello%20Anass,";
              }}
              className="group flex items-center gap-3 w-fit px-10 py-4 font-bold rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl"
              style={{ 
                backgroundColor: ACCENT_COLOR, 
                color: "#050505",
                boxShadow: `0 10px 40px -10px ${ACCENT_GLOW_STRONG}` 
              }}
            >
              Contact me
            </button>
          </Reveal>
        </div>

        {/* DROITE : IMAGE DYNAMIQUE */}
        <motion.div 
           initial={{ opacity: 0, x: 50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 1, delay: 0.5 }}
           className="relative flex justify-center lg:justify-end"
        >
          {/* Halo pulsant derrière l'image */}
          

          {/* Conteneur principal de l'image avec animation de flottement et rotation */}
          <motion.div 
            animate={{ y: [0, -15, 0], rotateZ: [0, 1.5, -1.5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.03, rotateZ: 0 }}
            className="relative z-10 p-2 rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-sm shadow-2xl cursor-pointer"
          >
            <Reveal delay={0.3}>
              <div className="relative w-full max-w-[350px] md:max-w-[400px] aspect-[4/5] rounded-[2rem] overflow-hidden bg-zinc-900 group">
                 <img 
                   src={profileHero} 
                   alt="Anass" 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
              </div>
            </Reveal>

            {/* Déco Dots dynamique */}
            <motion.div 
                animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-4 top-20 w-5 h-5 rounded-full z-20"
                style={{ backgroundColor: ACCENT_COLOR, boxShadow: `0 0 25px ${ACCENT_COLOR}` }}
            />
             <motion.div 
                animate={{ y: [0, 10, 0], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-3 bottom-24 w-3 h-3 rounded-full z-20"
                style={{ backgroundColor: ACCENT_COLOR, boxShadow: `0 0 15px ${ACCENT_COLOR}` }}
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
