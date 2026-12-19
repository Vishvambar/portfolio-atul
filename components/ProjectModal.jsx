import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineXMark, HiOutlineWrenchScrewdriver, HiOutlineCube } from "react-icons/hi2";

export default function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slatebase/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface border border-slate-700/80 rounded-2xl shadow-2xl"
          >
            {/* Header Image or Blueprint Header */}
            <div className="relative aspect-[16/9] w-full bg-elevated overflow-hidden border-b border-slate-800">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center blueprint-grid text-slate-400">
                  <HiOutlineCube className="text-5xl text-accent mb-2" aria-hidden="true" />
                  <span className="text-xs uppercase tracking-widest font-medium">
                    Engineering Prototype Model
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="absolute top-3 right-3 p-2 rounded-full bg-slatebase/80 border border-slate-700 text-slate-100 hover:bg-slatebase hover:border-accent transition-colors duration-150"
              >
                <HiOutlineXMark className="text-xl" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-accent/15 text-accent border border-accent/30">
                    {project.category}
                  </span>
                  <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-sky-500/10 text-blueprint border border-sky-500/25">
                    {project.duration}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold text-slate-50 leading-snug"
                >
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {project.details && (
                <div className="grid gap-4 pt-4 border-t border-slate-800">
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-accent mb-1.5">
                      Objective
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.details.objective}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-blueprint mb-1.5">
                      Approach
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.details.approach}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-emerald-400 mb-1.5">
                      Outcome
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.details.outcome}
                    </p>
                  </div>
                </div>
              )}

              {/* Tools */}
              <div className="pt-4 border-t border-slate-800">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3">
                  <HiOutlineWrenchScrewdriver className="text-sm text-accent" aria-hidden="true" />
                  <span>Tools & Focus Areas</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(project.details?.tools || project.tags || []).map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 text-xs font-medium rounded-md bg-elevated text-slate-200 border border-slate-700/80"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-sm font-semibold rounded-lg border border-slate-700 text-slate-200 hover:border-accent hover:text-white transition-colors duration-150"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

