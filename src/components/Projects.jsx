import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { PROJECTS } from "../data/projects";

const ACCENT_COLOR = "rgb(141, 255, 139)";

void motion;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const StatCard = ({ label, value }) => (
  <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
    <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-500">{label}</p>
    <p className="text-sm font-semibold text-zinc-100">{value}</p>
  </div>
);

export default function Projects() {
  const navigate = useNavigate();

  const handleProjectClick = (projectId) => {
    navigate(`/project/${projectId}`);
  };

  const handleKeyDown = (event, projectId) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleProjectClick(projectId);
    }
  };

  return (
    <section id="projects" className="relative overflow-hidden bg-[#0e0e0e] py-32">
      <div className="pointer-events-none absolute left-[-10%] top-24 h-72 w-72 rounded-full bg-[rgb(141,255,139)]/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-10%] top-[35%] h-80 w-80 rounded-full bg-white/[0.04] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-20 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 backdrop-blur-sm">
              <span
                className="h-2 w-2 rounded-full shadow-[0_0_12px_rgba(141,255,139,0.7)]"
                style={{ backgroundColor: ACCENT_COLOR }}
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-300">
                Portfolio Selection
              </span>
            </div>

            <h2 className="text-5xl font-black tracking-tighter text-white md:text-7xl">
              Projects built with product thinking, engineering rigor, and visual care
              <span style={{ color: ACCENT_COLOR }}>.</span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard label="Selected work" value={`${PROJECTS.length} case studies`} />
            <StatCard label="Main focus" value="Full-stack apps, AI, and usable interfaces" />
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-8 xl:grid-cols-2"
        >
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              variants={cardVariants}
              onClick={() => handleProjectClick(project.id)}
              onKeyDown={(event) => handleKeyDown(event, project.id)}
              role="button"
              tabIndex={0}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-white/8 bg-[radial-gradient(circle_at_top_right,rgba(141,255,139,0.14),transparent_28%),linear-gradient(180deg,rgba(24,24,27,0.96),rgba(10,10,10,0.98))] shadow-[0_24px_90px_rgba(0,0,0,0.32)] transition-all duration-500 hover:-translate-y-1 hover:border-[rgba(141,255,139,0.35)] hover:shadow-[0_30px_110px_rgba(0,0,0,0.42)] focus:outline-none focus:ring-2 focus:ring-[rgb(141,255,139)]/40"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgb(141,255,139)]/70 to-transparent" />
              </div>

              <div className="relative aspect-[16/10] overflow-hidden bg-[#111111]">
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-black/15 to-black/10" />
                <img
                  src={project.mainImage}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute left-5 top-5 z-20 flex items-center gap-3">
                  <span className="rounded-full border border-white/12 bg-black/45 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-100 backdrop-blur-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full border border-white/12 bg-black/45 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-300 backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 z-20">
                  <p className="max-w-2xl text-sm leading-6 text-zinc-200/90 md:text-[15px]">
                    {project.tagline}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-6 p-7 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <h3 className="text-3xl font-bold tracking-tight text-white transition-colors group-hover:text-zinc-100">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex gap-2 text-zinc-500">
                    {project.links?.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="rounded-full border border-white/10 bg-white/[0.03] p-2.5 transition-all hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                        aria-label={`Open ${project.title} source code`}
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {project.links?.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="rounded-full border border-white/10 bg-white/[0.03] p-2.5 transition-all hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                        aria-label={`Open ${project.title} live demo`}
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-[15px] leading-7 text-zinc-300/90">
                  {project.description || project.objective}
                </p>

                {project.overviewStats?.length > 0 && (
                  <div className="grid gap-3 sm:grid-cols-3">
                    {project.overviewStats.slice(0, 3).map((stat) => (
                      <div
                        key={`${project.id}-${stat.label}`}
                        className="rounded-2xl border border-white/8 bg-black/20 p-4"
                      >
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.28em] text-zinc-500">
                          {stat.label}
                        </p>
                        <p className="text-sm font-semibold text-zinc-100">{stat.value}</p>
                      </div>
                    ))}
                  </div>
                )}

                {project.highlights?.length > 0 && (
                  <div className="space-y-3">
                    {project.highlights.slice(0, 3).map((highlight) => (
                      <div key={highlight} className="flex items-start gap-3 text-sm leading-6 text-zinc-300">
                        <span
                          className="mt-2 h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: ACCENT_COLOR }}
                        />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-auto border-t border-white/8 pt-5">
                  <div className="mb-5 flex flex-wrap gap-2">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-zinc-700/60 bg-zinc-900/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="rounded-full border border-zinc-800 bg-zinc-900/40 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-500">
                      View case study
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-700 transition-colors duration-300 group-hover:border-[rgb(141,255,139)]">
                      <ArrowRight
                        size={20}
                        className="text-zinc-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[rgb(141,255,139)]"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
