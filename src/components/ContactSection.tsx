import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

export function ContactSection() {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [statusNote, setStatusNote] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setStatusNote('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          _replyto: senderEmail.trim(),
          _subject: subject.trim() || `Portfolio Inquiry from ${name.trim()}`,
          message: message.trim(),
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || (data && data.success === 'false')) {
        throw new Error(data?.message || 'Unable to deliver message right now.');
      }

      setStatus('sent');
      setStatusNote(
        `Delivered via FormSubmit to ${PROFILE.email}. (If this is your very first submission, check your inbox once to click FormSubmit's activation link.)`,
      );
      setName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setStatusNote(
        err instanceof Error
          ? `${err.message} You can also email ${PROFILE.email} directly.`
          : `Could not reach mail relay. Please email ${PROFILE.email} directly.`,
      );
    }
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-gold-300">
              09 / Direct Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-silver-100 sm:text-5xl">
              Let&apos;s build <span className="silver-text">something together.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-silver-200">
              Open to Data Science, Data Analytics, Machine Learning, and AI Engineering roles,
              internships, and collaborative technical projects.
            </p>

            <div className="mt-8 space-y-3.5">
              <div className="chrome-panel flex items-center justify-between rounded-2xl p-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-sm text-silver-100 transition hover:text-gold-300"
                >
                  <Mail className="h-4 w-4 text-gold-300" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 rounded-full border border-gold-400/30 px-3 py-1 font-mono text-[10px] text-gold-200 transition hover:border-gold-300"
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="chrome-panel flex items-center gap-3 rounded-2xl p-4 text-sm text-silver-100 transition hover:border-gold-400/45"
              >
                <Phone className="h-4 w-4 text-jade-300" />
                <span>{PROFILE.phone}</span>
              </a>

              <div className="chrome-panel flex items-center gap-3 rounded-2xl p-4 text-sm text-silver-200">
                <MapPin className="h-4 w-4 text-gold-300" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-obsidian-850/75 px-5 py-2.5 text-xs font-semibold text-silver-100 transition hover:border-gold-300 hover:bg-gold-400/15"
              >
                <Linkedin className="h-4 w-4 text-gold-300" /> LinkedIn{' '}
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-jade-400/35 bg-jade-600/20 px-5 py-2.5 text-xs font-semibold text-jade-300 transition hover:border-jade-300"
              >
                <Github className="h-4 w-4" /> GitHub <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="chrome-panel-strong silver-border-glow rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-gold-400/15 pb-4">
                <h3 className="font-display text-xl font-bold text-silver-100">
                  Send a Direct Message
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-jade-300">
                  Sends directly to {PROFILE.email}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="font-mono text-xs text-silver-200">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter / Collaborator Name"
                    className="mt-1.5 w-full rounded-xl border border-gold-400/25 bg-obsidian-950/75 px-4 py-2.5 text-sm text-silver-100 placeholder:text-silver-500 focus:border-gold-300 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="font-mono text-xs text-silver-200">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-gold-400/25 bg-obsidian-950/75 px-4 py-2.5 text-sm text-silver-100 placeholder:text-silver-500 focus:border-gold-300 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-subject" className="font-mono text-xs text-silver-200">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Data Science / AI Role or Project Inquiry"
                  className="mt-1.5 w-full rounded-xl border border-gold-400/25 bg-obsidian-950/75 px-4 py-2.5 text-sm text-silver-100 placeholder:text-silver-500 focus:border-gold-300 focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="font-mono text-xs text-silver-200">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here — it will be sent straight to Kaivalya's email..."
                  className="mt-1.5 w-full rounded-xl border border-gold-400/25 bg-obsidian-950/75 px-4 py-2.5 text-sm text-silver-100 placeholder:text-silver-500 focus:border-gold-300 focus:outline-none"
                />
              </div>

              {status === 'sent' && (
                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-jade-400/40 bg-jade-600/20 p-3.5 text-xs text-silver-100">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-jade-300" />
                  <p>{statusNote}</p>
                </div>
              )}

              {status === 'error' && (
                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-gold-400/40 bg-obsidian-900/80 p-3.5 text-xs text-gold-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                  <p>{statusNote}</p>
                </div>
              )}

              <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <p className="font-mono text-[11px] text-silver-400">
                  Sent directly from this page via FormSubmit — no mail app popup.
                </p>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-[#121612] transition hover:bg-gold-300 disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <>
                      Sending... <Loader2 className="h-4 w-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      Send Message <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
