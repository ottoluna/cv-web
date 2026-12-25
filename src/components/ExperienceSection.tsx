import { Briefcase, Calendar, GraduationCap } from 'lucide-react';
import type { ProfileData } from '../data/cvData';

interface ExperienceSectionProps {
  profile: ProfileData;
}

export function ExperienceSection({ profile }: ExperienceSectionProps) {
  return (
    <section id="experiencia" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
          Trayectoria Profesional
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Experiencia &amp; Formación
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {/* Timeline */}
          <div className="space-y-6 lg:col-span-2">
            {profile.experiences.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className="relative rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 transition-colors hover:border-slate-700"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                      <Briefcase className="h-4 w-4 shrink-0 text-cyan-400" />
                      {exp.company}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-cyan-300">{exp.role}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-slate-800 bg-slate-950 px-3 py-1 font-mono text-xs text-slate-300">
                    <Calendar className="h-3 w-3 text-cyan-400" />
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-800 bg-slate-950/70 px-2 py-0.5 font-mono text-[11px] text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education & Certifications Sidebar */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6">
              <div className="flex items-center gap-2.5 text-white">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/30">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold">Educación</h3>
              </div>

              <div className="mt-5 border-l-2 border-cyan-500/40 pl-4">
                <p className="font-semibold text-white">
                  Pontificia Universidad Católica del Perú (PUCP)
                </p>
                <p className="mt-1 text-sm text-cyan-300">Ingeniero Electrónico</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6">
              <h3 className="text-base font-bold text-white">Formación Continua</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3">
                  <p className="font-medium text-white">Fundamentos de SQL Server</p>
                  <p className="mt-0.5 font-mono text-xs text-slate-400">DMC Perú · 2022</p>
                </li>
                <li className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3">
                  <p className="font-medium text-white">Python para Ciencia de Datos</p>
                  <p className="mt-0.5 font-mono text-xs text-slate-400">Sistemas UNI · 2020</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
