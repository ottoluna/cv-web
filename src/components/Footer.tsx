import { PROFILE } from '../data/cvData';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
        </p>
        <p className="font-mono text-slate-400">
          Servido con Nginx + Docker en Easypanel · {PROFILE.domain}
        </p>
      </div>
    </footer>
  );
}
