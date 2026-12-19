import { useState, useCallback } from "react";
import Head from "next/head";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  HiOutlineArrowDownRight,
  HiOutlineDocumentText,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineClipboardDocument,
  HiOutlineCheck,
  HiOutlineCube,
  HiOutlineArrowUpRight,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
} from "react-icons/hi2";
import { RiLinkedinFill } from "react-icons/ri";

import Navbar from "../components/Navbar";
import ProjectModal from "../components/ProjectModal";
import { getPortfolioContent } from "../lib/portfolio";

const revealProps = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
};

export async function getServerSideProps() {
  const data = await getPortfolioContent();
  return {
    props: { data },
  };
}

export default function Home({ data }) {
  const [activeProject, setActiveProject] = useState(null);
  const [copied, setCopied] = useState(false);

  const totalTechnicalSkills = data.skillGroups.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  const metrics = [
    { value: data.projects.length, label: "Engineering Projects" },
    { value: data.experience.length, label: "Industry Roles" },
    { value: data.leadership.length, label: "Leadership Positions" },
    { value: totalTechnicalSkills, label: "Technical Skills" },
  ];

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(data.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [data.contact.email]);

  return (
    <>
      <Head>
        <title>{data.identity.name} | Civil Engineering Portfolio</title>
        <meta name="description" content={data.identity.summary} />
        <meta
          property="og:title"
          content={`${data.identity.name} | Civil Engineering Portfolio`}
        />
        <meta property="og:description" content={data.identity.summary} />
        <meta property="og:type" content="website" />
      </Head>

      <Navbar name={data.identity.name} />

      <main id="top" className="relative">
        {/* ==================== HERO ==================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 text-left"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-elevated/90 border border-slate-700/80 text-xs font-medium text-slate-200 mb-6">
                <span
                  className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"
                  aria-hidden="true"
                />
                <span>{data.identity.availability}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-slate-50 leading-[1.12]">
                {data.identity.headline.split("sustainable").map((part, idx, arr) => (
                  <span key={idx}>
                    {part}
                    {idx < arr.length - 1 && (
                      <span className="text-accent">sustainable</span>
                    )}
                  </span>
                ))}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {data.identity.summary}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <HiOutlineMapPin className="text-accent text-base" aria-hidden="true" />
                  {data.identity.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HiOutlineAcademicCap className="text-blueprint text-base" aria-hidden="true" />
                  MIT-ADT University · 2023–2027
                </span>
              </div>

              {/* Zero-friction CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-accent text-slatebase font-semibold text-sm hover:bg-accentHover transition-colors duration-150"
                >
                  <span>View Projects</span>
                  <HiOutlineArrowDownRight className="text-base" aria-hidden="true" />
                </a>
                <a
                  href="/api/resume"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-elevated border border-slate-700 text-slate-100 font-semibold text-sm hover:border-accent hover:text-white transition-colors duration-150"
                >
                  <HiOutlineDocumentText className="text-base text-accent" aria-hidden="true" />
                  <span>View Resume</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-700/80 text-slate-300 font-medium text-sm hover:border-slate-500 hover:text-white hover:bg-white/5 transition-colors duration-150"
                >
                  <HiOutlineEnvelope className="text-base" aria-hidden="true" />
                  <span>Contact</span>
                </a>
              </div>
            </motion.div>

            {/* Right Visual (Visible on BOTH mobile & desktop) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-2xl border border-slate-800 bg-surface/90 p-3 sm:p-4 overflow-hidden shadow-2xl">
                <div className="relative aspect-[4/3] lg:aspect-[5/5] w-full rounded-xl overflow-hidden bg-elevated">
                  <Image
                    src="/civil_3d_building.webp"
                    alt="3D civil engineering structural building model"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-contain p-2"
                  />
                </div>
                <div className="mt-3 pt-3 border-t border-slate-800/90 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-medium text-slate-200">{data.identity.title}</span>
                  <span className="font-mono text-blueprint">B.Tech · SOES</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Snapshot Metrics Strip (Visible on ALL viewports) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 lg:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
          >
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="section-card px-5 py-4 sm:py-5 flex flex-col justify-between"
              >
                <span className="text-2xl sm:text-3xl font-bold text-accent tabular-nums">
                  {metric.value}
                </span>
                <span className="mt-1 text-xs sm:text-sm text-slate-400 font-medium">
                  {metric.label}
                </span>
              </div>
            ))}
          </motion.div>
        </section>

        {/* ==================== PROJECTS ==================== */}
        <section
          id="projects"
          className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-t border-slate-800/80"
        >
          <motion.div {...revealProps} className="max-w-2xl mb-10 sm:mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">
              Selected Work
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-slate-50">
              Projects &amp; Research
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Academic research, CAD highway design, and sustainable construction projects. Select any card to view its full engineering case study.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.projects.map((project, idx) => (
              <motion.article
                key={project.id}
                {...revealProps}
                transition={{
                  duration: 0.38,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setActiveProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open case study for ${project.title}`}
                className={`section-card section-card-hover overflow-hidden flex flex-col cursor-pointer group ${
                  idx === data.projects.length - 1 && data.projects.length % 2 === 1
                    ? "md:col-span-2 md:flex-row"
                    : ""
                }`}
              >
                {/* Project Image or Blueprint Visual */}
                <div
                  className={`relative bg-elevated overflow-hidden shrink-0 ${
                    idx === data.projects.length - 1 && data.projects.length % 2 === 1
                      ? "aspect-[16/10] md:aspect-auto md:w-2/5"
                      : "aspect-[16/10] w-full"
                  }`}
                >
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full min-h-[180px] flex flex-col items-center justify-center blueprint-grid text-slate-400 p-6">
                      <HiOutlineCube
                        className="text-4xl text-accent mb-2 transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span className="text-xs uppercase tracking-widest font-medium text-slate-300 text-center">
                        Prototype Model
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slatebase/70 via-transparent to-transparent" />
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-accent/15 text-accent border border-accent/25">
                      {project.category}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {project.duration}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold text-slate-50 leading-snug group-hover:text-accent transition-colors duration-150">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed flex-1">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-medium rounded-md bg-elevated text-slate-300 border border-slate-700/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-sm font-medium text-slate-200 group-hover:text-accent transition-colors duration-150">
                    <span>View Case Study</span>
                    <HiOutlineArrowUpRight
                      className="text-base transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ==================== EXPERIENCE & EDUCATION ==================== */}
        <section
          id="experience"
          className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-t border-slate-800/80"
        >
          <motion.div {...revealProps} className="max-w-2xl mb-10 sm:mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">
              Background
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-slate-50">
              Experience &amp; Education
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Practical industry exposure in design, construction operations, and stakeholder coordination alongside undergraduate engineering studies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Experience Timeline */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-slate-400">
                <HiOutlineBriefcase className="text-base text-accent" aria-hidden="true" />
                <span>Industry Experience</span>
              </div>

              {data.experience.map((exp, idx) => (
                <motion.div
                  key={`${exp.company}-${idx}`}
                  {...revealProps}
                  transition={{ duration: 0.38, delay: idx * 0.08 }}
                  className="section-card p-5 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white p-1.5 shrink-0 flex items-center justify-center border border-slate-700 overflow-hidden">
                      <Image
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        width={48}
                        height={48}
                        className="object-contain w-full h-full"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base sm:text-lg font-semibold text-slate-50">
                          {exp.role}
                        </h3>
                        <span className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-sky-500/10 text-blueprint border border-sky-500/25">
                          {exp.type}
                        </span>
                      </div>
                      <p className="text-sm text-accent font-medium mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-medium rounded-md bg-elevated text-slate-300 border border-slate-700/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right Column: Profile + Education + Leadership */}
            <div className="lg:col-span-5 space-y-5">
              {/* Education */}
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-slate-400">
                <HiOutlineAcademicCap className="text-base text-accent" aria-hidden="true" />
                <span>Education</span>
              </div>

              {data.education.map((edu) => (
                <motion.div
                  key={edu.degree}
                  {...revealProps}
                  className="section-card p-5 sm:p-6"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-accent/60 shrink-0 bg-elevated">
                      <Image
                        src="/atul.webp"
                        alt={data.identity.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-blueprint">
                        {edu.period} · {edu.status}
                      </span>
                      <h3 className="text-base font-semibold text-slate-50 leading-snug mt-0.5">
                        {edu.degree}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-slate-200">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{edu.location}</p>
                  <ul className="mt-4 space-y-2">
                    {edu.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-blueprint mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}

              {/* Leadership */}
              <motion.div {...revealProps} className="section-card p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-slate-400 mb-4">
                  <HiOutlineSparkles className="text-base text-accent" aria-hidden="true" />
                  <span>Leadership &amp; Campus Roles</span>
                </div>
                <ul className="space-y-3">
                  {data.leadership.map((item) => (
                    <li
                      key={`${item.role}-${item.organization}`}
                      className="border-b border-slate-800/80 last:border-b-0 pb-2.5 last:pb-0"
                    >
                      <div className="text-sm font-semibold text-slate-100">
                        {item.role}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {item.organization}
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ==================== SKILLS ==================== */}
        <section
          id="skills"
          className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-t border-slate-800/80"
        >
          <motion.div {...revealProps} className="max-w-2xl mb-10 sm:mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">
              Capabilities
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-slate-50">
              Technical Skills &amp; Certifications
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Core engineering, estimation, and management competencies developed through coursework, lab research, and industry training.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.skillGroups.map((group, idx) => (
              <motion.div
                key={group.title}
                {...revealProps}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="section-card p-5"
              >
                <h3 className="text-sm font-semibold text-accent mb-3.5">
                  {group.title}
                </h3>
                <ul className="space-y-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="text-sm text-slate-200 flex items-center gap-2"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-sm bg-blueprint shrink-0"
                        aria-hidden="true"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            <motion.div {...revealProps} className="section-card p-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3">
                <HiOutlineShieldCheck className="text-base text-accent" aria-hidden="true" />
                <span>Certifications</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="px-2.5 py-1 text-xs font-medium rounded-md bg-elevated text-slate-200 border border-slate-700/80"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div {...revealProps} className="section-card p-5">
              <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3">
                Soft Skills
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {data.softSkills.join(" · ")}
              </p>
            </motion.div>

            <motion.div {...revealProps} className="section-card p-5">
              <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3">
                Languages &amp; Athletics
              </div>
              <p className="text-sm text-slate-200">
                <span className="text-slate-400">Languages:</span>{" "}
                {data.languages.join(", ")}
              </p>
              <p className="text-sm text-slate-200 mt-2">
                <span className="text-slate-400">Sports:</span>{" "}
                {data.sports.join(", ")}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ==================== CONTACT ==================== */}
        <section
          id="contact"
          className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-slate-800/80"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <motion.div
              {...revealProps}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Get in Touch
              </span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-slate-50">
                Let&apos;s build something lasting.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
                {data.contact.description}
              </p>

              <div className="mt-8 space-y-3">
                {/* Clickable Email + Copy */}
                <div className="section-card p-4 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${data.contact.email}`}
                    className="inline-flex items-center gap-3 text-slate-100 hover:text-accent transition-colors duration-150 min-w-0"
                  >
                    <span className="w-10 h-10 rounded-lg bg-elevated border border-slate-700 flex items-center justify-center text-accent shrink-0">
                      <HiOutlineEnvelope className="text-xl" aria-hidden="true" />
                    </span>
                    <span className="text-sm sm:text-base font-medium truncate">
                      {data.contact.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-700 text-slate-300 hover:border-accent hover:text-white transition-colors duration-150"
                  >
                    {copied ? (
                      <>
                        <HiOutlineCheck className="text-sm text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <HiOutlineClipboardDocument className="text-sm" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Clickable LinkedIn */}
                <a
                  href={data.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="section-card section-card-hover p-4 flex items-center justify-between gap-3 group"
                >
                  <span className="inline-flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-elevated border border-slate-700 flex items-center justify-center text-blueprint shrink-0">
                      <RiLinkedinFill className="text-xl" aria-hidden="true" />
                    </span>
                    <span className="text-sm sm:text-base font-medium text-slate-100 group-hover:text-accent transition-colors duration-150 truncate">
                      {data.contact.linkedinDisplay}
                    </span>
                  </span>
                  <HiOutlineArrowUpRight
                    className="text-slate-400 group-hover:text-accent shrink-0"
                    aria-hidden="true"
                  />
                </a>

                {/* Location */}
                <div className="section-card p-4 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-elevated border border-slate-700 flex items-center justify-center text-accent shrink-0">
                    <HiOutlineMapPin className="text-xl" aria-hidden="true" />
                  </span>
                  <span className="text-sm sm:text-base text-slate-200 font-medium">
                    {data.contact.location}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Availability Card */}
            <motion.div
              {...revealProps}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="lg:col-span-6 section-card p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold text-slate-50">
                  Currently Open To
                </h3>
                <p className="mt-1.5 text-sm text-slate-400">
                  Opportunities aligned with engineering execution and sustainable growth:
                </p>

                <ul className="mt-6 space-y-3">
                  {data.contact.availableFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-elevated/80 border border-slate-800 text-sm text-slate-200"
                    >
                      <span
                        className="w-2 h-2 rounded-full bg-accent shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${data.contact.email}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent text-slatebase font-semibold text-sm hover:bg-accentHover transition-colors duration-150 flex-1 sm:flex-none"
                >
                  <HiOutlineEnvelope className="text-base" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
                <a
                  href="/api/resume"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-slate-700 text-slate-100 font-semibold text-sm hover:border-accent hover:text-white transition-colors duration-150 flex-1 sm:flex-none"
                >
                  <HiOutlineDocumentText className="text-base text-accent" aria-hidden="true" />
                  <span>View Resume</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 bg-slatebase/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>
            &copy; {new Date().getFullYear()} {data.identity.name}. All rights reserved.
          </span>
          <a
            href="#top"
            className="text-slate-300 hover:text-accent transition-colors duration-150"
          >
            Back to top &uarr;
          </a>
        </div>
      </footer>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
