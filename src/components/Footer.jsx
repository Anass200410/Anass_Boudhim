import React from 'react';

const ACCENT_COLOR = "#8dff8b";
const FONT_STACK = `Montserrat, "Montserrat Fallback", sans-serif`;

const Badge = ({ label, value }) => (
  <div className="bg-[#161616] border border-zinc-800 rounded-full px-5 py-2 self-start flex items-center gap-2 whitespace-nowrap shadow-sm">
    <span className="text-[12px] font-bold text-zinc-500 tracking-[0.2em] uppercase">{label}:</span>
    <span className="text-[12px] font-bold tracking-[0.2em] uppercase" style={{ color: ACCENT_COLOR }}>{value}</span>
  </div>
);

const ServicePage = () => {
  return (
    <div className="min-h-screen bg-[#0e0e0e] text-zinc-400 p-8 md:p-20 selection:bg-zinc-500/30" style={{ fontFamily: FONT_STACK }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
        
        {/* COLONNE GAUCHE: TITRE FIXE */}
        <div className="lg:sticky lg:top-24 h-fit">
          <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.85] tracking-tighter mb-10">
            LET'S BUILD<br />
            YOUR NEXT<br />
            PRODUCT<span style={{ color: ACCENT_COLOR }}>.</span>
          </h1>
          <p className="leading-relaxed font-light text-zinc-300 max-w-md" style={{ fontSize: '24px' }}>
            If you're looking for a clean, modern, high-performing website or app, 
            I can help you design and build it end-to-end.
          </p>
          
          {/* Petit indicateur de statut */}
          <div className="mt-12 flex items-center gap-3">
             <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: ACCENT_COLOR, boxShadow: `0 0 12px ${ACCENT_COLOR}` }}></div>
             <span className="text-xs uppercase tracking-[0.3em] font-bold text-zinc-500">Available for new projects</span>
          </div>
        </div>

        {/* COLONNE DROITE: LISTE ÉDITORIALE */}
        <div className="space-y-20">
          
          {/* Item 1 */}
          <div className="border-t border-zinc-800/60 pt-10 flex flex-col md:flex-row justify-between gap-8 group">
            <div className="max-w-xl">
              <h2 className="text-zinc-500 font-black text-sm mb-6 uppercase tracking-[0.4em] group-hover:text-white transition-colors">
                01. What I can do for you
              </h2>
              <p className="leading-relaxed font-light text-zinc-300" style={{ fontSize: '24px' }}>
                Landing pages, portfolios, dashboards, <span className="text-white font-normal">full-stack web apps</span>, UI/UX implementation, and deployment.
              </p>
            </div>
            <Badge label="Focus" value="Quality" />
          </div>

          {/* Item 2 */}
          <div className="border-t border-zinc-800/60 pt-10 flex flex-col md:flex-row justify-between gap-8 group">
            <div className="max-w-xl">
              <h2 className="text-zinc-500 font-black text-sm mb-6 uppercase tracking-[0.4em] group-hover:text-white transition-colors">
                02. How the process works
              </h2>
              <p className="leading-relaxed font-light text-zinc-300" style={{ fontSize: '24px' }}>
                Quick discovery → scope → build → review → launch. You get <span className="text-white font-normal">clean code</span> and predictable delivery.
              </p>
            </div>
            <Badge label="Updates" value="Weekly" />
          </div>

          {/* Item 3 */}
          <div className="border-t border-zinc-800/60 pt-10 flex flex-col md:flex-row justify-between gap-8 group">
            <div className="max-w-xl">
              <h2 className="text-zinc-500 font-black text-sm mb-6 uppercase tracking-[0.4em] group-hover:text-white transition-colors">
                03. Typical Timeline
              </h2>
              <p className="leading-relaxed font-light text-zinc-300" style={{ fontSize: '24px' }}>
                Small site: <span className="text-white font-normal">3–7 days</span>. Medium project: 2–4 weeks. Larger apps planned by milestones.
              </p>
            </div>
            <Badge label="Speed" value="Fast" />
          </div>

          {/* Item 4 */}
          <div className="border-t border-zinc-800/60 pt-10 flex flex-col md:flex-row justify-between gap-8 group">
            <div className="max-w-xl">
              <h2 className="text-zinc-500 font-black text-sm mb-6 uppercase tracking-[0.4em] group-hover:text-white transition-colors">
                04. What I need from you
              </h2>
              <p className="leading-relaxed font-light text-zinc-300" style={{ fontSize: '24px' }}>
                A short brief, examples you like, content/assets, and a list of <span className="text-white font-normal">required features</span>.
              </p>
            </div>
            <Badge label="Start" value="Simple" />
          </div>

        </div>
      </div>
    </div>
  );
};

export default ServicePage;
