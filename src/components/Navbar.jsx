import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const ACCENT_COLOR = "#8dff8b"; 
const ACCENT_GLOW = "rgba(141, 255, 139, 0.2)";
const FONT_STACK = `Montserrat, "Montserrat Fallback", sans-serif`;
const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Exp." },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

void motion;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const current = NAV_LINKS.find((link) => {
        const el = document.getElementById(link.id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 300 && rect.bottom >= 300;
      });
      if (current) setActiveSection(current.id);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
      setActiveSection(id);
    }
  };

  return (
    <>
      {/* ================= DESKTOP SIDEBAR ================= */}
      <motion.aside
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        className="fixed left-0 top-0 h-full w-20 z-[100] hidden lg:flex flex-col items-center py-12 border-r border-white/5 bg-[#050505]/20 backdrop-blur-xl"
        style={{ fontFamily: FONT_STACK }}
      >
        {/* Logo Textuel Minimaliste (Remplaçant l'image) */}
        <div className="mb-16">
          <motion.div
            onClick={() => scrollToSection("home")}
            whileHover={{ scale: 1.1 }}
            className="cursor-pointer text-2xl font-black text-white"
          >
            A<span style={{ color: ACCENT_COLOR }}>.</span>
          </motion.div>
        </div>

        {/* Navigation Verticale */}
        <nav className="flex flex-col flex-1 justify-center gap-10">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="relative flex items-center justify-center group py-4 px-2"
              >
                {/* Indicateur Actif : Point Lumineux */}
                {isActive && (
                  <motion.div 
                    layoutId="activeSideBar"
                    className="absolute -left-0 w-[2px] h-8 rounded-full"
                    style={{ 
                      backgroundColor: ACCENT_COLOR,
                      boxShadow: `0 0 15px ${ACCENT_COLOR}`
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 35 }}
                  />
                )}

                <span 
                  className={`text-[13px] uppercase tracking-[0.3em] transition-all duration-300
                    ${isActive ? "text-white font-bold" : "text-zinc-500 group-hover:text-zinc-200 font-medium"}
                  `}
                  style={{ 
                    writingMode: 'vertical-rl', 
                    transform: 'rotate(180deg)' // Lecture de bas en haut pour plus de style
                  }}
                >
                  {link.label}
                </span>
              </button>
            );
          })}
        </nav>
      </motion.aside>

      {/* ================= MOBILE NAVBAR ================= */}
      <header className="fixed top-0 left-0 w-full z-[100] lg:hidden p-6" style={{ fontFamily: FONT_STACK }}>
         <nav className={`flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-500 border ${
            scrolled || menuOpen ? "bg-[#0a0a0a]/90 border-white/10 backdrop-blur-2xl shadow-2xl" : "bg-transparent border-transparent"
         }`}>
            <div onClick={() => scrollToSection("home")} className="text-xl font-black text-white cursor-pointer">
                A<span style={{ color: ACCENT_COLOR }}>.</span>
            </div>
            <button 
              onClick={() => setMenuOpen(!menuOpen)} 
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
              style={{ color: menuOpen ? ACCENT_COLOR : 'white' }}
            >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
         </nav>

         <AnimatePresence>
           {menuOpen && (
             <motion.div
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -20 }}
               className="mt-4 bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
             >
               <div className="flex flex-col p-3 gap-1">
                 {NAV_LINKS.map((link) => (
                   <button
                     key={link.id}
                     onClick={() => scrollToSection(link.id)}
                     className={`px-6 py-4 rounded-xl text-left text-sm uppercase tracking-widest transition-all ${
                       activeSection === link.id ? "bg-zinc-900 text-white font-bold" : "text-zinc-500"
                     }`}
                     style={{ color: activeSection === link.id ? ACCENT_COLOR : '' }}
                   >
                     {link.label}
                   </button>
                 ))}
               </div>
             </motion.div>
           )}
         </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
