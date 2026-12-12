import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Mail, MessageSquare, Phone, Send, Loader2 } from 'lucide-react';
import { PROFILE } from '../data/cvData';

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error' | 'unconfigured';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Oportunidad Laboral / Entrevista');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorDetail, setErrorDetail] = useState('');

  const webhookUrl = (
    window.__APP_CONFIG__?.VITE_N8N_WEBHOOK_URL ||
    (import.meta.env.VITE_N8N_WEBHOOK_URL as string | undefined) ||
    ''
  ).trim();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Anti-spam honeypot: pretend success silently if filled by a bot
    if (honeypot) {
      setStatus('success');
      return;
    }

    if (!webhookUrl) {
      setStatus('unconfigured');
      return;
    }

    setStatus('sending');
    setErrorDetail('');

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject,
          message: message.trim(),
          source: PROFILE.domain,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setErrorDetail(err instanceof Error ? err.message : 'Error de conexión');
    }
  }

  return (
    <section id="contacto" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Left column: info */}
          <div className="lg:col-span-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Contacto Directo
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Conversemos
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Si buscas experiencia en optimización RAN 4G/5G, automatización con Python,
              arquitecturas RAG/MCP o flujos en n8n, escríbeme aquí. Tu mensaje dispara una
              alerta directa a mi <span className="font-semibold text-cyan-300">Telegram</span> vía
              webhook.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
              >
                <Mail className="h-5 w-5 text-cyan-400" />
                <div>
                  <span className="block text-xs text-slate-400">Correo electrónico</span>
                  <span className="font-medium">{PROFILE.email}</span>
                </div>
              </a>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
              >
                <Phone className="h-5 w-5 text-cyan-400" />
                <div>
                  <span className="block text-xs text-slate-400">Teléfono / WhatsApp</span>
                  <span className="font-medium">{PROFILE.phone}</span>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 text-xs text-slate-400">
                <MessageSquare className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>
                  Integrado con <code className="text-slate-200">n8n</code> +{' '}
                  <code className="text-slate-200">Telegram Bot API</code> en VPS Contabo.
                </span>
              </div>
            </div>
          </div>

          {/* Right column: form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6 sm:p-8"
            >
              {/* Honeypot field */}
              <input
                type="text"
                name="companyFax"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-slate-300">
                    Nombre / Empresa *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. María Pérez — Tech Recruiting"
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-slate-300">
                    Correo de contacto *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@empresa.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className="block text-xs font-medium text-slate-300">
                  Motivo
                </label>
                <select
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                >
                  <option value="Oportunidad Laboral / Entrevista">
                    Oportunidad Laboral / Entrevista
                  </option>
                  <option value="Consultoría RAN 4G/5G">Consultoría RAN 4G/5G</option>
                  <option value="Proyecto Python / IA / n8n">
                    Proyecto Python / IA / n8n
                  </option>
                  <option value="Consulta General">Consulta General</option>
                </select>
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="block text-xs font-medium text-slate-300">
                  Mensaje *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Cuéntame brevemente sobre el puesto, proyecto o consulta..."
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                />
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Enviando a Telegram...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Enviar Mensaje
                    </>
                  )}
                </button>

                <span className="text-xs text-slate-400">
                  Respuesta directa a tu correo o WhatsApp.
                </span>
              </div>

              {status === 'success' && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    ¡Mensaje enviado! Se ha notificado a mi Telegram vía n8n. Te responderé a la
                    brevedad.
                  </span>
                </div>
              )}

              {status === 'unconfigured' && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    El webhook aún no está configurado en esta build (variable{' '}
                    <code>VITE_N8N_WEBHOOK_URL</code>). Mientras tanto puedes escribirme a{' '}
                    <a href={`mailto:${PROFILE.email}`} className="underline">
                      {PROFILE.email}
                    </a>
                    .
                  </span>
                </div>
              )}

              {status === 'error' && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    No se pudo enviar el mensaje ({errorDetail}). Por favor escríbeme directo a{' '}
                    <a href={`mailto:${PROFILE.email}`} className="underline">
                      {PROFILE.email}
                    </a>
                    .
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
