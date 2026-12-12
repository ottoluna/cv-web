import { useState } from 'react';
import { Download, Menu, Terminal, X } from 'lucide-react';
import { PROFILE } from '../data/cvData';

const NAV_LINKS = [
  { label: 'Perfil', href: '#perfil' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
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
            <span className="block text-sm font-bold tracking-tight">Otto Luna</span>
            <span className="block font-mono text-[11px] text-slate-400">
              {PROFILE.domain}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE.cvPdfPath}
            download="ottoluna_cv_2026.pdf"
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
              href={PROFILE.cvPdfPath}
              download="ottoluna_cv_2026.pdf"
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
