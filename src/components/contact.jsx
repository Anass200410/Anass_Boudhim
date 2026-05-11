import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

// --- Couleurs ---
const ACCENT_COLOR = "rgb(141, 255, 139)"; 
const BG_COLOR = "#0e0e0e"; 
const FIELD_BG = "#1a1a1a"; 

void motion;

// Nouveau composant de Reveal Électrique
const ElectricReveal = ({ children, delay = 0.2, width = "fit-content" }) => {
  return (
    <div style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay + 0.2 }}
      >
        {children}
      </motion.div>
      
      {/* La barre violette qui slide */}
      <motion.div
        variants={{
          hidden: { left: 0 },
          visible: { left: "100%" },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay, ease: "easeIn" }}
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

export default function Contact() {
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const sendEmail = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:as.boudhim@gmail.com?subject=${encodeURIComponent("Contact from " + formData.user_name)}&body=${encodeURIComponent(formData.message + "\n\nFrom: " + formData.user_email)}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden" style={{ backgroundColor: BG_COLOR }}>
      
      {/* Cercle décoratif de fond */}
      <div 
        className="absolute left-10 md:left-20 top-1/2 w-2 h-2 rounded-full hidden md:block"
        style={{ backgroundColor: ACCENT_COLOR, boxShadow: `0 0 15px ${ACCENT_COLOR}` }}
      />

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        
        {/* --- HEADER --- */}
        <div className="mb-16 flex flex-col items-center">
          <ElectricReveal delay={0.1}>
            <div className="flex items-center gap-4">
              <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter">
                Contact
              </h2>
              <div 
                className="w-4 h-4 md:w-6 md:h-6 rounded-full mt-4 md:mt-8"
                style={{ backgroundColor: ACCENT_COLOR, boxShadow: `0 0 20px ${ACCENT_COLOR}` }}
              />
            </div>
          </ElectricReveal>
          
          <div className="mt-8 text-center">
            <ElectricReveal delay={0.3}>
              <p className="text-zinc-400 text-lg">
                Have an idea to discuss? Shoot me an email! 
              </p>
            </ElectricReveal>
            <ElectricReveal delay={0.4}>
                <p className="text-zinc-400 text-lg">
                    Find me on <a href="https://www.linkedin.com/in/anass-boudhim-6aaab3270/" 
                    className="font-bold hover:underline" style={{ color: ACCENT_COLOR }}>LinkedIn</a>
                    &nbsp;or <a href="https://github.com/Anass200410" className="font-bold hover:underline" style={{ color: ACCENT_COLOR }}>Github</a>.
                </p>
            </ElectricReveal>
          </div>
        </div>

        {/* --- FORMULAIRE --- */}
        <form onSubmit={sendEmail} className="max-w-2xl mx-auto space-y-6">
          
          <div className="grid md:grid-cols-2 gap-4">
            <ElectricReveal delay={0.5} width="100%">
                <input
                type="text"
                name="user_name"
                required
                value={formData.user_name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full text-white px-4 py-5 rounded-xl border border-zinc-800/50 focus:outline-none focus:border-violet-500 transition-all placeholder:text-zinc-600 text-sm"
                style={{ backgroundColor: FIELD_BG }}
                />
            </ElectricReveal>

            <ElectricReveal delay={0.6} width="100%">
                <input
                type="email"
                name="user_email"
                required
                value={formData.user_email}
                onChange={handleChange}
                placeholder="Your email"
                className="w-full text-white px-4 py-5 rounded-xl border border-zinc-800/50 focus:outline-none focus:border-violet-500 transition-all placeholder:text-zinc-600 text-sm"
                style={{ backgroundColor: FIELD_BG }}
                />
            </ElectricReveal>
          </div>

          <ElectricReveal delay={0.7} width="100%">
            <textarea
              name="message"
              required
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
              className="w-full text-white px-4 py-5 rounded-xl border border-zinc-800/50 focus:outline-none focus:border-violet-500 transition-all placeholder:text-zinc-600 resize-none text-sm"
              style={{ backgroundColor: FIELD_BG }}
            ></textarea>
          </ElectricReveal>

          <ElectricReveal delay={0.8} width="100%">
            <button
              type="submit"
              className="w-full py-5 rounded-xl font-bold text-lg text-white flex items-center justify-center gap-3 transition-all hover:brightness-125 active:scale-[0.98]"
              style={{ 
                backgroundColor: FIELD_BG, 
                border: "1px solid rgba(139, 92, 246, 0.3)", // Bordure subtile violette
                boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
              }}
            >
              <Mail size={20} style={{ color: ACCENT_COLOR }} />
              Send Email
            </button>
          </ElectricReveal>
          
        </form>
      </div>
    </section>
  );
}
