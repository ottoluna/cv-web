import { useMemo, useState } from 'react';
import { PROJECTS, type ProfileData, type ProjectCategory } from '../data/cvData';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  profile: ProfileData;
}

export function ProjectsSection({ profile }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const categories: { id: ProjectCategory; label: string }[] = useMemo(
    () => [
      { id: 'all', label: 'Todos' },
      { id: 'automation', label: 'Automatización & n8n' },
      { id: 'telecom', label: profile.mode === 'ia' ? 'RAG, MCP & Python' : 'Telecom & IA' },
      { id: 'personal', label: 'Personal / Makers' },
    ],
    [profile.mode]
  );

  const orderedProjects = useMemo(() => {
    const orderMap = new Map(profile.projectOrder.map((id, idx) => [id, idx]));
    return [...PROJECTS].sort(
      (a, b) => (orderMap.get(a.id) ?? 99) - (orderMap.get(b.id) ?? 99)
    );
  }, [profile.projectOrder]);

  const filtered =
    activeCategory === 'all'
      ? orderedProjects
      : orderedProjects.filter((p) => p.category === activeCategory);

  return (
    <section id="proyectos" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Portafolio &amp; Demos
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Proyectos Profesionales y Personales
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              {profile.projectsSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-cyan-500 text-slate-950 shadow-sm shadow-cyan-500/20'
                      : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
