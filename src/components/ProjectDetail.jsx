import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, useAnimation, AnimatePresence } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Github,
  ExternalLink,
  Layers,
  CheckCircle2,
  Code2,
  ArrowLeft,
  Database,
  Brain,
  Target,
  Award,
  Maximize2,
  X,
} from "lucide-react";

import { getProjectById } from "../data/projects";

const ACCENT_COLOR = "rgb(141, 255, 139)";

void motion;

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
          hidden: { opacity: 0, y: 40 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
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
        transition={{ duration: 0.5, ease: "easeIn", delay }}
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

const QuickFact = ({ label, value }) => (
  <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-5 backdrop-blur-sm">
    <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-500">{label}</p>
    <p className="text-base font-semibold text-white">{value}</p>
  </div>
);

const OverviewCard = ({ label, title, text }) => (
  <div className="rounded-[1.75rem] border border-white/8 bg-zinc-900/40 p-6 transition-colors duration-300 hover:border-[rgba(141,255,139,0.25)] hover:bg-zinc-900/70">
    <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.32em] text-zinc-500">{label}</p>
    <h3 className="mb-3 text-2xl font-bold tracking-tight text-white">{title}</h3>
    <p className="text-sm leading-7 text-zinc-300">{text}</p>
  </div>
);

export default function ProjectDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [imgIndex, setImgIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const project = getProjectById(id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setImgIndex(0);
    setActiveTab("overview");
  }, [id]);

  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isLightboxOpen]);

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505]">
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-light tracking-wide text-zinc-300">Project not found</h2>
          <button
            onClick={() => navigate("/")}
            className="group mx-auto flex items-center justify-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            Return home
          </button>
        </div>
      </div>
    );
  }

  const isDataScienceProject = project.id === 5;
  const activeImages = project.gallery?.length > 0 ? project.gallery : [project.mainImage];

  const handleNextImage = (event) => {
    event?.stopPropagation();
    setImgIndex((prev) => (prev + 1) % activeImages.length);
  };

  const handlePrevImage = (event) => {
    event?.stopPropagation();
    setImgIndex((prev) => (prev - 1 + activeImages.length) % activeImages.length);
  };

  const tabs = isDataScienceProject
    ? [
        { id: "overview", label: "Overview", icon: <Layers size={16} /> },
        { id: "dataset", label: "Dataset", icon: <Database size={16} /> },
        { id: "models", label: "Models", icon: <Brain size={16} /> },
        { id: "results", label: "Results", icon: <Award size={16} /> },
      ]
    : [
        { id: "overview", label: "Overview", icon: <Layers size={16} /> },
        { id: "features", label: "Features", icon: <Target size={16} /> },
        { id: "tech", label: "Technologies", icon: <Code2 size={16} /> },
      ];

  return (
    <div className="min-h-screen bg-[#0e0e0e] font-sans text-zinc-100 selection:bg-[rgb(141,255,139)] selection:text-black">
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl"
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              className="absolute right-8 top-8 z-50 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
              onClick={() => setIsLightboxOpen(false)}
            >
              <X size={24} />
            </button>

            <div
              className="relative flex w-full max-w-7xl items-center justify-center px-4"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                onClick={handlePrevImage}
                className="absolute left-8 rounded-full border border-white/10 bg-white/5 p-4 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white/10"
              >
                <ChevronLeft size={32} />
              </button>

              <motion.img
                key={imgIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={activeImages[imgIndex]}
                alt={`${project.title} fullscreen view`}
                className="max-h-[85vh] w-auto rounded-xl object-contain"
              />

              <button
                onClick={handleNextImage}
                className="absolute right-8 rounded-full border border-white/10 bg-white/5 p-4 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white/10"
              >
                <ChevronRight size={32} />
              </button>

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/50 px-6 py-2 text-sm font-medium tracking-widest text-white/80 backdrop-blur-md">
                {imgIndex + 1} / {activeImages.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="fixed left-0 right-0 top-0 z-40 border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
            <span className="text-sm font-medium tracking-wide">Back</span>
          </button>

          <div className="flex gap-4">
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 transition-all duration-300 hover:scale-110 hover:text-white"
              >
                <Github size={20} />
              </a>
            )}
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 transition-all duration-300 hover:scale-110 hover:text-white"
              >
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden pb-14 pt-36">
        <div className="pointer-events-none absolute left-[-10%] top-10 h-72 w-72 rounded-full bg-[rgb(141,255,139)]/10 blur-[120px]" />
        <div className="pointer-events-none absolute right-[-8%] top-24 h-80 w-80 rounded-full bg-white/[0.04] blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-5xl"
          >
            <Reveal delay={0.1}>
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-3 py-1 backdrop-blur-sm">
                <span
                  className="h-2 w-2 rounded-full shadow-[0_0_8px_rgba(141,255,139,0.8)]"
                  style={{ backgroundColor: ACCENT_COLOR }}
                />
                <span className="text-xs font-semibold uppercase tracking-widest text-zinc-300">{project.category}</span>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <h1 className="mb-6 text-5xl font-black tracking-tighter text-white md:text-7xl">{project.title}</h1>
            </Reveal>

            <Reveal delay={0.28} width="100%">
              <p className="max-w-4xl text-xl leading-8 text-zinc-200 md:text-2xl">{project.tagline || project.description}</p>
            </Reveal>

            <Reveal delay={0.36} width="100%">
              <p className="mt-6 max-w-4xl text-base leading-8 text-zinc-400 md:text-lg">
                {project.longDescription || project.description || project.objective}
              </p>
            </Reveal>

            {project.overviewStats?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {project.overviewStats.map((stat) => (
                  <QuickFact key={`${project.id}-${stat.label}`} label={stat.label} value={stat.value} />
                ))}
              </motion.div>
            )}

            {project.highlights?.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.6 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                {project.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-zinc-300"
                  >
                    {highlight}
                  </span>
                ))}
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="group relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-[2rem] border border-zinc-800/50 bg-[#111111] shadow-2xl md:aspect-[21/9]"
            onClick={() => setIsLightboxOpen(true)}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={imgIndex}
                initial={{ opacity: 0, filter: "blur(10px)", scale: 1.05 }}
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                src={activeImages[imgIndex]}
                alt={`${project.title} - view ${imgIndex + 1}`}
                className="absolute inset-0 h-full w-full origin-center object-cover"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-60 transition-opacity duration-500 group-hover:opacity-40" />

            <div className="absolute right-6 top-6 translate-y-2 rounded-full border border-white/10 bg-black/40 p-3 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <Maximize2 size={20} />
            </div>

            {activeImages.length > 1 && (
              <>
                <div className="absolute inset-y-0 left-0 flex w-1/4 items-center px-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <button
                    onClick={handlePrevImage}
                    className="rounded-full border border-white/10 bg-white/10 p-3 text-white backdrop-blur-md transition-all hover:bg-white/20"
                  >
                    <ChevronLeft size={24} />
                  </button>
                </div>

                <div className="absolute inset-y-0 right-0 flex w-1/4 items-center justify-end px-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <button
                    onClick={handleNextImage}
                    className="rounded-full border border-white/10 bg-white/10 p-3 text-white backdrop-blur-md transition-all hover:bg-white/20"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/50 px-4 py-1.5 text-xs font-semibold tracking-widest text-white/90 backdrop-blur-md">
                  {imgIndex + 1} / {activeImages.length}
                </div>
              </>
            )}
          </motion.div>

          {activeImages.length > 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-6 grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-8"
            >
              {activeImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setImgIndex(index)}
                  className={`relative aspect-square overflow-hidden rounded-xl transition-all duration-500 ${
                    index === imgIndex
                      ? "scale-[0.98] ring-2 ring-[rgb(141,255,139)] ring-offset-2 ring-offset-[#050505]"
                      : "grayscale-[50%] opacity-50 hover:scale-[1.02] hover:grayscale-0 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${index + 1}`} className="h-full w-full object-cover" />
                  {index !== imgIndex && (
                    <div className="absolute inset-0 bg-black/20 transition-colors duration-300 hover:bg-transparent" />
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <section className="sticky top-0 z-30 border-b border-white/5 bg-[#050505]/90 pb-4 pt-20 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6">
          <div className="w-max overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/50 p-1.5 scrollbar-hide">
            <div className="flex gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-[rgb(141,255,139)] text-black shadow-lg"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="min-h-[400px]"
            >
              {activeTab === "overview" && (
                <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
                  <div className="max-w-2xl space-y-7">
                    <div>
                      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-500">Overview</p>
                      <h2 className="text-4xl font-bold tracking-tight text-white">{project.tagline || "Project overview"}</h2>
                    </div>

                    <p className="text-lg leading-8 text-zinc-300">
                      {project.longDescription || project.description || project.objective}
                    </p>

                    {project.highlights?.length > 0 && (
                      <div className="space-y-4 rounded-[1.75rem] border border-white/8 bg-zinc-900/35 p-6">
                        <h3 className="text-xl font-bold text-white">What stands out</h3>
                        <div className="space-y-4">
                          {project.highlights.map((highlight) => (
                            <div key={highlight} className="flex items-start gap-4">
                              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[rgb(141,255,139)]" />
                              <p className="text-zinc-300">{highlight}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="grid gap-4">
                    {(project.overviewSections || []).map((section) => (
                      <OverviewCard
                        key={`${project.id}-${section.label}`}
                        label={section.label}
                        title={section.title}
                        text={section.text}
                      />
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "dataset" && isDataScienceProject && project.distribution && (
                <div className="space-y-12">
                  <div className="max-w-4xl space-y-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-500">Dataset analysis</p>
                    <h2 className="text-4xl font-bold tracking-tight text-white">Exploring the signal before modeling</h2>
                    <p className="text-lg leading-8 text-zinc-300">
                      {project.distribution.description || project.dataset?.description}
                    </p>
                  </div>

                  <div className="grid gap-8 md:grid-cols-2">
                    <div className="group space-y-4">
                      <div className="overflow-hidden rounded-[1.75rem] border border-zinc-800 bg-[#111]">
                        <img
                          src={project.distribution.image1}
                          alt="Customer distribution by churn status"
                          className="w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <p className="text-sm font-medium text-zinc-500">Distribution of customers by churn status</p>
                    </div>

                    <div className="group space-y-4">
                      <div className="overflow-hidden rounded-[1.75rem] border border-zinc-800 bg-[#111]">
                        <img
                          src={project.distribution.image2}
                          alt="Customer distribution by gender"
                          className="w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <p className="text-sm font-medium text-zinc-500">Distribution of customers by gender</p>
                    </div>
                  </div>

                  {project.dataset && (
                    <div className="rounded-[2rem] border border-zinc-800/50 bg-zinc-900/40 p-8">
                      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                        <div className="max-w-3xl">
                          <h3 className="mb-4 text-2xl font-bold text-white">Dataset information</h3>
                          <p className="leading-8 text-zinc-300">{project.dataset.description}</p>
                        </div>

                        {project.dataset.image && (
                          <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-800 bg-[#111]">
                            <img src={project.dataset.image} alt={project.dataset.name} className="h-full w-full object-cover" />
                          </div>
                        )}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <QuickFact label="Dataset" value={project.dataset.name} />
                        <QuickFact label="Size" value={project.dataset.size} />
                        <QuickFact label="Source" value={project.dataset.source} />
                      </div>

                      {project.dataset.url && (
                        <a
                          href={project.dataset.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[rgb(141,255,139)] transition-colors hover:text-white"
                        >
                          Explore dataset on Kaggle <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}

              {activeTab === "models" && isDataScienceProject && (
                <div className="space-y-10">
                  <div className="max-w-4xl space-y-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-500">Model comparison</p>
                    <h2 className="text-4xl font-bold tracking-tight text-white">Three approaches, one churn prediction problem</h2>
                    <p className="text-lg leading-8 text-zinc-300">
                      Each model was evaluated to balance predictive quality and interpretability, giving a clearer view of both performance and business usefulness.
                    </p>
                  </div>

                  <div className="grid gap-8">
                    {[project.model1, project.model2, project.model3].filter(Boolean).map((model) => (
                      <div
                        key={model.title}
                        className={`rounded-[2rem] border p-8 transition-all duration-500 ${
                          model.title.includes("Random Forest")
                            ? "border-[rgb(141,255,139)]/30 bg-zinc-900/60 hover:border-[rgb(141,255,139)]"
                            : "border-zinc-800/50 bg-zinc-900/40 hover:border-zinc-700"
                        }`}
                      >
                        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <h3 className="text-2xl font-bold text-white">{model.title}</h3>
                            {model.objective && <p className="mt-2 max-w-3xl text-sm leading-7 text-zinc-400">{model.objective}</p>}
                          </div>
                          <span className="rounded-full border border-[rgb(141,255,139)]/20 bg-[rgb(141,255,139)]/10 px-4 py-1.5 text-sm font-bold text-[rgb(141,255,139)]">
                            Accuracy: {model.accuracy}
                          </span>
                        </div>

                        <p className="mb-8 max-w-4xl leading-8 text-zinc-300">{model.description}</p>

                        <div className={`grid gap-6 ${model.matrix ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}>
                          {model.images && (
                            <img
                              src={model.images}
                              alt={`${model.title} visualization`}
                              className="w-full rounded-[1.5rem] border border-zinc-800 bg-[#111]"
                            />
                          )}
                          {model.matrix && (
                            <img
                              src={model.matrix}
                              alt={`${model.title} confusion matrix`}
                              className="w-full rounded-[1.5rem] border border-zinc-800 bg-[#111]"
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "results" && isDataScienceProject && project.conclusion && (
                <div className="max-w-5xl space-y-12">
                  <div className="space-y-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-500">Results</p>
                    <h2 className="text-4xl font-bold tracking-tight text-white">{project.conclusion.title}</h2>
                  </div>

                  <div className="relative overflow-hidden rounded-[2rem] border border-[rgb(141,255,139)]/20 bg-gradient-to-br from-[rgb(141,255,139)]/5 to-transparent p-10">
                    <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-[rgb(141,255,139)]/10 blur-[100px]" />
                    <p className="relative z-10 mb-8 text-lg leading-8 text-zinc-300">{project.conclusion.summary}</p>

                    {project.conclusion.keyFindings && (
                      <>
                        <h3 className="relative z-10 mb-6 text-xl font-bold text-white">Key findings</h3>
                        <div className="relative z-10 space-y-4">
                          {project.conclusion.keyFindings.map((finding) => (
                            <div
                              key={finding}
                              className="flex items-start gap-4 rounded-2xl border border-white/5 bg-black/40 p-5"
                            >
                              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[rgb(141,255,139)]" />
                              <p className="text-zinc-300">{finding}</p>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  <div className="rounded-[2rem] border border-zinc-800/50 bg-zinc-900/40 p-8">
                    <h3 className="mb-8 text-xl font-bold text-white">Performance comparison</h3>
                    <div className="space-y-8">
                      {[
                        { label: "Decision Tree", value: 73, color: "bg-zinc-600" },
                        { label: "Logistic Regression", value: 74, color: "bg-zinc-500" },
                        { label: "Random Forest", value: 79, color: "bg-[rgb(141,255,139)]" },
                      ].map((stat, index) => (
                        <div key={stat.label}>
                          <div className="mb-3 flex justify-between">
                            <span className="text-sm font-semibold text-zinc-400">{stat.label}</span>
                            <span className="text-sm font-bold text-white">{stat.value}%</span>
                          </div>
                          <div className="h-3 w-full overflow-hidden rounded-full border border-zinc-800 bg-[#111]">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${stat.value}%` }}
                              transition={{ duration: 1.2, delay: 0.2 + index * 0.15, ease: "easeOut" }}
                              className={`h-full rounded-full ${stat.color}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "features" && !isDataScienceProject && (
                <div className="max-w-5xl space-y-10">
                  <div className="space-y-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-500">Features</p>
                    <h2 className="text-4xl font-bold tracking-tight text-white">What this project delivers</h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {project.features?.length > 0 ? (
                      project.features.map((feature, index) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="group flex items-start gap-4 rounded-[1.5rem] border border-zinc-800/50 bg-zinc-900/40 p-5 transition-colors hover:border-zinc-700 hover:bg-zinc-900/80"
                        >
                          <CheckCircle2
                            size={20}
                            className="mt-0.5 shrink-0 text-[rgb(141,255,139)] opacity-80 transition-opacity group-hover:opacity-100"
                          />
                          <span className="leading-7 text-zinc-300">{feature}</span>
                        </motion.div>
                      ))
                    ) : (
                      <p className="font-light text-zinc-500">No features listed.</p>
                    )}
                  </div>
                </div>
              )}

              {activeTab === "tech" && !isDataScienceProject && (
                <div className="max-w-5xl space-y-10">
                  <div className="space-y-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-500">Technology</p>
                    <h2 className="text-4xl font-bold tracking-tight text-white">Architecture and implementation stack</h2>
                    <p className="text-lg leading-8 text-zinc-300">
                      The stack was chosen to keep the experience responsive on the frontend while providing a maintainable backend foundation for authentication, business logic, and data handling.
                    </p>
                  </div>

                  <div className="rounded-[2rem] border border-zinc-800/50 bg-zinc-900/40 p-8">
                    <div className="mb-8 flex flex-wrap gap-3">
                      {project.tech?.length > 0 ? (
                        project.tech.map((tech, index) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="cursor-default rounded-xl border border-zinc-800/50 bg-zinc-900/40 px-5 py-2.5 text-sm font-semibold tracking-wide text-zinc-300 transition-all duration-300 hover:border-[rgb(141,255,139)]/50 hover:bg-zinc-900/80"
                          >
                            {tech}
                          </motion.span>
                        ))
                      ) : (
                        <p className="font-light text-zinc-500">No technologies listed.</p>
                      )}
                    </div>

                    {project.overviewStats?.length > 0 && (
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {project.overviewStats.map((stat) => (
                          <QuickFact key={`tech-${project.id}-${stat.label}`} label={stat.label} value={stat.value} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
