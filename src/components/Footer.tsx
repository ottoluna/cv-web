import type { ProfileData } from '../data/cvData';

interface FooterProps {
  profile: ProfileData;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <p className="font-mono text-slate-400">
          Servido con Nginx + Docker en Easypanel · {profile.domain}
        </p>
      </div>
    </footer>
  );
}
