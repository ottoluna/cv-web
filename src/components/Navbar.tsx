import { useState } from 'react';
import { Download, Menu, Terminal, X } from 'lucide-react';
import type { ProfileData, ProfileMode } from '../data/cvData';

interface NavbarProps {
  profile: ProfileData;
  onSwitchProfile: (mode: ProfileMode) => void;
}

const NAV_LINKS = [
  { label: 'Perfil', href: '#perfil' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar({ profile, onSwitchProfile }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#perfil"
          className="flex items-center gap-2.5 text-slate-100 transition-colors hover:text-cyan-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 ring-1 ring-cyan-500/30 text-cyan-400">
            <Terminal className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight">{profile.name}</span>
            <span className="block font-mono text-[11px] text-slate-400">
              {profile.domain}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
            >
              {item.label}
            </a>
          ))}

          {/* Profile switcher */}
          <div
            className="inline-flex rounded-lg border border-slate-800 bg-slate-900/90 p-0.5 text-[11px] font-medium"
            role="group"
            aria-label="Cambiar perfil de CV"
          >
            <button
              type="button"
              onClick={() => onSwitchProfile('ia')}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                profile.mode === 'ia'
                  ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              IA &amp; Auto
            </button>
            <button
              type="button"
              onClick={() => onSwitchProfile('telecom')}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                profile.mode === 'telecom'
                  ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Telecom 4G/5G
            </button>
          </div>

          <a
            href={profile.cvPdfPath}
            download={profile.cvPdfFilename}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-sm shadow-cyan-500/20 transition-all hover:bg-cyan-400"
          >
            <Download className="h-3.5 w-3.5" />
            Descargar CV
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-900 md:hidden"
          aria-label="Abrir menú"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 md:hidden">
          <div className="mb-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                onSwitchProfile('ia');
                setOpen(false);
              }}
              className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold ${
                profile.mode === 'ia'
                  ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/40'
                  : 'border border-slate-800 text-slate-400'
              }`}
            >
              CV IA &amp; Automatización
            </button>
            <button
              type="button"
              onClick={() => {
                onSwitchProfile('telecom');
                setOpen(false);
              }}
              className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold ${
                profile.mode === 'telecom'
                  ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/40'
                  : 'border border-slate-800 text-slate-400'
              }`}
            >
              CV Telecom 4G/5G
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-900 hover:text-cyan-400"
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.cvPdfPath}
              download={profile.cvPdfFilename}
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              <Download className="h-4 w-4" />
              Descargar CV (PDF)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
