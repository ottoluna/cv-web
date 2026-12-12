import { useState } from 'react';
import { CheckCircle2, Film, Maximize2, Music, Cpu, Workflow, X } from 'lucide-react';
import type { ProjectItem } from '../data/cvData';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const hasVideo = Boolean((project.videoMp4 || project.videoWebm) && !videoFailed);

  const CategoryIcon =
    project.category === 'personal'
      ? Music
      : project.category === 'telecom'
        ? Cpu
        : Workflow;

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/50 transition-all hover:border-cyan-500/40 hover:bg-slate-900/80">
        {/* Media Preview Area (Video Loop -> Poster Image -> Clean Technical Fallback) */}
        <div className="relative aspect-video w-full overflow-hidden border-b border-slate-800/80 bg-slate-950">
          {hasVideo ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster={project.posterImage}
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            >
              {project.videoWebm && <source src={project.videoWebm} type="video/webm" />}
              {project.videoMp4 && <source src={project.videoMp4} type="video/mp4" />}
            </video>
          ) : project.posterImage ? (
            <img
              src={project.posterImage}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="bg-grid-pattern flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                <CategoryIcon className="h-6 w-6" />
              </div>
              <p className="mt-3 font-mono text-xs text-slate-400">
                Demo en video lista para montar
              </p>
              <code className="mt-1 rounded bg-slate-900 px-2 py-0.5 text-[11px] text-cyan-300 ring-1 ring-slate-800">
                {project.videoPlaceholderHint}
              </code>
            </div>
          )}

          {/* Top-left badge */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-950/85 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-sm">
              <CategoryIcon className="h-3 w-3 text-cyan-400" />
              {project.categoryLabel}
            </span>
            {project.badge && (
              <span className="rounded-full bg-cyan-500/90 px-2.5 py-1 text-[11px] font-semibold text-slate-950">
                {project.badge}
              </span>
            )}
          </div>

          {/* Expand button when media exists */}
          {(hasVideo || project.posterImage) && (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              aria-label={`Ampliar vista de ${project.title}`}
              className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-950/85 px-2.5 py-1.5 text-xs font-medium text-slate-200 opacity-90 backdrop-blur-sm transition-opacity hover:border-cyan-400 hover:text-cyan-300"
            >
              {hasVideo ? <Film className="h-3.5 w-3.5 text-cyan-400" /> : <Maximize2 className="h-3.5 w-3.5" />}
              <span>{hasVideo ? 'Loop Demo' : 'Ampliar'}</span>
            </button>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="text-lg font-bold text-white">{project.title}</h3>
          <p className="mt-1 text-xs font-medium text-cyan-400">{project.subtitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {project.description}
          </p>

          <ul className="mt-4 space-y-2">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-slate-300">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-800 bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* Lightbox Modal for Video / Screenshot */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div>
                <h4 className="text-sm font-semibold text-white">{project.title}</h4>
                <p className="text-xs text-slate-400">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                aria-label="Cerrar vista"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-black">
              {hasVideo ? (
                <video
                  autoPlay
                  loop
                  muted
                  controls
                  playsInline
                  poster={project.posterImage}
                  className="max-h-[75vh] w-full object-contain"
                >
                  {project.videoWebm && <source src={project.videoWebm} type="video/webm" />}
                  {project.videoMp4 && <source src={project.videoMp4} type="video/mp4" />}
                </video>
              ) : (
                project.posterImage && (
                  <img
                    src={project.posterImage}
                    alt={project.title}
                    className="max-h-[75vh] w-full object-contain"
                  />
                )
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
