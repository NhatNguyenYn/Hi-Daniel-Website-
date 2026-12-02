"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Info, X } from "lucide-react";
import SmartLink from "./SmartLink";
import { useLenis } from "./SmoothScroll";
import { BETA_FORM_URL, BETA_ROLES } from "@/lib/beta-form";
import { pagePath, type Dictionary, type Locale } from "@/content";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * "Đăng ký miễn phí" → request an Early Beta test account. A native <dialog> (focus trap, Esc to close).
 * Sends to Formspree; success is shown only when Formspree accepted the request.
 */
export default function BetaRequestDialog({ open, onClose, t, locale }: { open: boolean; onClose: () => void; t: Dictionary; locale: Locale }) {
  const ref = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const lenis = useLenis();
  const id = useId();
  const f = t.betaForm;
  const connected = !!BETA_FORM_URL;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      lenis?.stop();
    } else if (!open && d.open) d.close();
  }, [open, lenis]);

  const close = () => {
    onClose();
    lenis?.start();
    if (status === "sent") {
      formRef.current?.reset();
      setStatus("idle");
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const bad: Record<string, boolean> = {};
    let first: HTMLInputElement | null = null;
    for (const el of Array.from(form.elements) as HTMLInputElement[])
      if (el.name && !el.checkValidity()) {
        bad[el.name] = true;
        first ??= el;
      }
    setInvalid(bad);
    if (first) {
      first.focus();
      return;
    }
    if (!BETA_FORM_URL) return;
    setStatus("sending");
    try {
      const data = new FormData(form);
      data.append("_subject", f.subject);
      data.append("language", locale);
      const res = await fetch(BETA_FORM_URL, { method: "POST", body: data, headers: { Accept: "application/json" } });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const field = (name: string) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": invalid[name] || undefined,
    "aria-describedby": invalid[name] ? `${id}-${name}-err` : undefined,
    onInput: () => invalid[name] && setInvalid((v) => ({ ...v, [name]: false })),
  });
  const label = (name: string, text: string, optional = false) => (
    <label htmlFor={`${id}-${name}`} className="mb-1.5 block text-caption font-semibold text-fg">
      {text}
      {optional ? <span className="font-medium text-fg-muted"> ({f.optional})</span> : <span aria-hidden className="text-link"> *</span>}
    </label>
  );
  const err = (name: string, text: string) =>
    invalid[name] ? (
      <p id={`${id}-${name}-err`} className="mt-1 text-caption text-danger">
        {text}
      </p>
    ) : null;

  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={(e) => e.target === ref.current && close()}
      aria-labelledby={`${id}-title`}
      data-lenis-prevent
      className="m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[560px] overflow-y-auto rounded-card bg-surface p-0 text-fg shadow-float backdrop:bg-navy-950/60"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={close}
          aria-label={f.close}
          className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full text-fg-muted transition-colors hover:bg-surface-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-focus"
        >
          <X size={20} />
        </button>

        {status === "sent" ? (
          <div className="py-6 text-center" role="status">
            <CheckCircle2 size={44} aria-hidden className="mx-auto text-success" />
            <h2 id={`${id}-title`} className="mt-4 text-title">
              {f.sentTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-[40ch] text-body text-fg-muted">{f.sentText}</p>
            <button type="button" onClick={close} className="btn-secondary mt-7">
              {f.close}
            </button>
          </div>
        ) : (
          <>
            <span className="eyebrow">{f.eyebrow}</span>
            <h2 id={`${id}-title`} className="mt-2 pr-10 text-title">
              {f.title}
            </h2>
            <p className="mt-2 text-body text-fg-muted">{f.intro}</p>

            {!connected && (
              <p role="note" className="mt-4 flex items-start gap-2.5 rounded-control bg-warning-soft px-4 py-3 text-caption font-medium text-fg">
                <Info size={18} aria-hidden className="mt-px shrink-0 text-warning" />
                <span>
                  {f.notConnected}{" "}
                  <SmartLink href={pagePath("beta", locale)} className="font-semibold text-link underline underline-offset-2">
                    {f.betaPage}
                  </SmartLink>
                </span>
              </p>
            )}

            <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                {label("name", f.name)}
                <input {...field("name")} required autoComplete="name" maxLength={120} className="field" />
                {err("name", f.required)}
              </div>
              <div>
                {label("email", f.email)}
                <input {...field("email")} type="email" required autoComplete="email" maxLength={160} className="field" />
                {err("email", f.invalidEmail)}
              </div>
              <div>
                {label("phone", f.phone)}
                <input {...field("phone")} type="tel" required autoComplete="tel" pattern="[0-9+()\s.\-]{8,20}" className="field" />
                {err("phone", f.invalidPhone)}
              </div>
              <div>
                {label("role", f.role)}
                <select {...field("role")} required defaultValue="" className="field">
                  <option value="" disabled>
                    {f.choose}
                  </option>
                  {BETA_ROLES.map((r) => (
                    <option key={r} value={r}>
                      {f.roles[r]}
                    </option>
                  ))}
                </select>
                {err("role", f.required)}
              </div>
              <div>
                {label("organization", f.organization, true)}
                <input {...field("organization")} autoComplete="organization" maxLength={160} className="field" />
              </div>
              <div className="sm:col-span-2">
                {label("message", f.message, true)}
                <textarea {...field("message")} rows={3} maxLength={1500} placeholder={f.messagePlaceholder} className="field h-auto py-3" />
              </div>
              {/* Spam trap for bots (Formspree drops submissions that fill it). */}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

              <p className="text-caption text-fg-muted sm:col-span-2">{f.privacy}</p>
              {status === "error" && (
                <p role="alert" className="rounded-control bg-danger-soft px-4 py-3 text-caption font-medium text-danger sm:col-span-2">
                  {f.error}
                </p>
              )}
              <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:justify-end">
                <button type="button" onClick={close} className="btn-ghost">
                  {f.cancel}
                </button>
                <button type="submit" disabled={!connected || status === "sending"} className="group btn-secondary">
                  {status === "sending" ? f.sending : f.submit}
                  <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
