import { Bot, Database, Globe, Radio } from 'lucide-react';
import type { ProfileData, SkillGroup } from '../data/cvData';

interface SkillsSectionProps {
  profile: ProfileData;
}

function getIcon(name: SkillGroup['iconName']) {
  switch (name) {
    case 'radio':
      return Radio;
    case 'database':
      return Database;
    case 'bot':
      return Bot;
    case 'globe':
      return Globe;
  }
}

export function SkillsSection({ profile }: SkillsSectionProps) {
  return (
    <section id="habilidades" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
          Stack Técnico
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Habilidades &amp; Herramientas
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {profile.skillGroups.map((group) => {
            const Icon = getIcon(group.iconName);
            return (
              <div
                key={group.title}
                className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 transition-colors hover:border-cyan-500/30"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/30">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-bold text-white">{group.title}</h3>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
