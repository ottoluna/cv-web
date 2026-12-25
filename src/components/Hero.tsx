import { ArrowRight, Download, MapPin, Send, Sparkles } from 'lucide-react';
import type { ProfileData } from '../data/cvData';

interface HeroProps {
  profile: ProfileData;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section
      id="perfil"
      className="bg-grid-pattern relative overflow-hidden border-b border-slate-800/80 py-16 sm:py-24"
    >
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{profile.badgeText}</span>
        </div>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-3 max-w-3xl text-lg font-medium text-cyan-400 sm:text-xl">
          {profile.headline}
        </p>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {profile.summary}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-cyan-400" />
            {profile.location}
          </span>
          <span className="text-slate-700">•</span>
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-cyan-400"
          >
            {profile.email}
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-400"
          >
            Ver Proyectos y Demos
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
          >
            <Send className="h-4 w-4" />
            Escríbeme (Alerta Telegram)
          </a>

          <a
            href={profile.cvPdfPath}
            download={profile.cvPdfFilename}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/80 px-5 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
          >
            <Download className="h-4 w-4" />
            CV en PDF
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-4 backdrop-blur-sm"
            >
              <div className="font-mono text-xl font-bold text-white sm:text-2xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
