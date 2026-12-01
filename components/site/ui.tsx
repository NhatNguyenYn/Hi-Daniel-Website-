// Server-rendered building blocks shared by every content page.
// Design rules: design-system/DESIGN.md (tokens only, one orange button per screen, cards without shadow at rest).
import { ArrowRight, ChevronDown, CircleCheck, Download, Info, TriangleAlert } from "lucide-react";
import SmartLink from "../SmartLink";
import { asset } from "@/lib/asset";
import { LogoMark } from "../Logo";
import type { Action, Block, CardItem, IconName, SitePages, Status } from "@/content/pages/types";
import { ICONS } from "./icons";

export { ICONS };



export function IconChip({ name, className = "" }: { name: IconName; className?: string }) {
  const Icon = ICONS[name];
  return (
    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-chip bg-navy-800 text-white ${className}`}>
      <Icon size={20} aria-hidden />
    </span>
  );
}

// Tinted background + coloured dot; the label itself is navy so small text keeps ≥ 4.5:1 on every surface.
const statusTone: Record<Status, [string, string]> = {
  available: ["bg-success-soft", "bg-success"],
  beta: ["bg-info-soft", "bg-info"],
  roadmap: ["bg-warning-soft", "bg-warning"],
};

export function StatusBadge({ status, labels }: { status: Status; labels: SitePages["ui"]["status"] }) {
  const [bg, dot] = statusTone[status];
  return (
    <span className={`badge shrink-0 text-navy-900 ${bg}`}>
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {labels[status]}
    </span>
  );
}

export function Breadcrumbs({ items, label }: { items: { name: string; href?: string }[]; label: string }) {
  return (
    <nav aria-label={label} className="text-caption text-fg-muted">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {it.href ? (
              <SmartLink href={it.href} className="rounded-sm underline-offset-4 hover:text-fg hover:underline focus-visible:outline-2 focus-visible:outline-focus">
                {it.name}
              </SmartLink>
            ) : (
              <span aria-current="page" className="font-semibold text-fg">
                {it.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ActionLink({ a, dark = false }: { a: Action; dark?: boolean }) {
  const cls = a.variant === "primary" ? "btn-primary group" : dark ? "btn-ghost-dark group" : "btn-ghost group";
  return (
    <SmartLink href={a.href} className={cls}>
      {a.label}
      <ArrowRight size={18} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
    </SmartLink>
  );
}

/** Top of every content page: breadcrumb, eyebrow, title, lead, optional status note and actions. */
export function PageHero({
  crumbs,
  crumbLabel,
  eyebrow,
  title,
  lead,
  status,
  actions,
  children,
}: {
  crumbs: { name: string; href?: string }[];
  crumbLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  status?: string;
  actions?: Action[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-48 -z-10 mx-auto h-[520px] max-w-[1000px] opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, rgb(255 106 19 / .16), transparent 70%), radial-gradient(closest-side at 22% 60%, rgb(61 139 255 / .14), transparent 70%)",
        }}
      />
      <div className="container-x">
        <Breadcrumbs items={crumbs} label={crumbLabel} />
        <span className="eyebrow mt-8 !text-flame-700">{eyebrow}</span>
        <h1 className="heading-lg mt-4 max-w-[20ch] text-navy-900">{title}</h1>
        <p className="mt-6 max-w-[62ch] text-body-lg text-fg-muted sm:text-[19px]">{lead}</p>
        {status && (
          <p role="note" className="mt-6 flex max-w-[640px] items-start gap-3 rounded-quote bg-surface p-4 text-[15px] text-navy-900/80 ring-1 ring-line">
            <Info size={20} aria-hidden className="mt-0.5 shrink-0 text-flame-700" />
            {status}
          </p>
        )}
        {actions && actions.length > 0 && (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {actions.map((a) => (
              <ActionLink key={a.href + a.label} a={a} />
            ))}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="max-w-[720px]">
      {eyebrow && <span className="eyebrow !text-flame-700">{eyebrow}</span>}
      <h2 className={`text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-navy-900 ${eyebrow ? "mt-4" : ""}`}>{title}</h2>
      {intro && <p className="mt-4 max-w-[62ch] text-body-lg text-fg-muted">{intro}</p>}
    </div>
  );
}

function Card({ item, labels, onWhite }: { item: CardItem; labels: SitePages["ui"]; onWhite: boolean }) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        {item.icon ? <IconChip name={item.icon} /> : <span />}
        {item.status && <StatusBadge status={item.status} labels={labels.status} />}
      </div>
      <h3 className="mt-5 text-title text-navy-900">{item.title}</h3>
      <p className="mt-2 text-body text-fg-muted">{item.text}</p>
      {item.points && (
        <ul className="mt-4 flex flex-col gap-2">
          {item.points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-body text-navy-900/80">
              <CircleCheck size={18} aria-hidden className="mt-0.5 shrink-0 text-success" />
              {p}
            </li>
          ))}
        </ul>
      )}
      {item.href && (
        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[15px] font-semibold text-link">
          {item.linkLabel ?? labels.learnMore}
          <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      )}
    </>
  );
  const base = `flex h-full flex-col rounded-card p-7 ring-1 ring-line ${onWhite ? "bg-paper" : "bg-surface"}`;
  if (item.href)
    return (
      <SmartLink
        href={item.href}
        className={`group ${base} transition-[box-shadow,translate] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`}
      >
        {body}
      </SmartLink>
    );
  return <div className={base}>{body}</div>;
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((f) => (
        <details key={f.q} className="group rounded-quote bg-surface ring-1 ring-line open:ring-line-strong">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-quote p-5 text-[16px] font-semibold text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-6 [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDown size={20} aria-hidden className="mt-0.5 shrink-0 text-fg-muted transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <p className="-mt-1 px-5 pb-5 text-body text-fg-muted sm:px-6 sm:pb-6">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Notice({ tone, title, text }: { tone: "info" | "warning"; title: string; text: string }) {
  const Icon = tone === "warning" ? TriangleAlert : Info;
  return (
    <div role="note" className={`flex items-start gap-4 rounded-quote p-6 ring-1 ring-line ${tone === "warning" ? "bg-warning-soft" : "bg-flame-50"}`}>
      <Icon size={22} aria-hidden className={`mt-0.5 shrink-0 ${tone === "warning" ? "text-warning" : "text-flame-700"}`} />
      <div>
        <p className="font-bold text-navy-900">{title}</p>
        <p className="mt-1 text-body text-navy-900/75">{text}</p>
      </div>
    </div>
  );
}

export function CtaPanel({ title, text, actions }: { title: string; text?: string; actions: Action[] }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
      <div aria-hidden className="pointer-events-none absolute top-1/2 -right-[8%] -translate-y-1/2 opacity-10">
        <LogoMark dark className="h-[46vmin] w-[46vmin]" />
      </div>
      <div className="container-x relative">
        <h2 className="max-w-[20ch] text-[clamp(1.9rem,4vw,3.25rem)] leading-[1.08] font-extrabold tracking-[-0.03em]">{title}</h2>
        {text && <p className="mt-5 max-w-[56ch] text-body-lg text-white/75">{text}</p>}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {actions.map((a) => (
            <ActionLink key={a.href + a.label} a={a} dark />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Renders a list of content blocks, alternating white and paper backgrounds. */
export function Blocks({ blocks, labels }: { blocks: Block[]; labels: SitePages["ui"] }) {
  let n = 0;
  return (
    <>
      {blocks.map((b, i) => {
        if (b.type === "cta") return <CtaPanel key={i} title={b.title} text={b.text} actions={b.actions} />;
        const onWhite = n++ % 2 === 0;
        const cls = `${onWhite ? "bg-white" : "bg-paper"} py-20 sm:py-28 scroll-mt-20`;
        switch (b.type) {
          case "cards": {
            const cols = b.columns ?? 3;
            const grid = cols === 2 ? "sm:grid-cols-2" : cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
            return (
              <section key={i} id={b.id} className={cls}>
                <div className="container-x">
                  <SectionHead eyebrow={b.eyebrow} title={b.title} intro={b.intro} />
                  <ul className={`mt-12 grid gap-5 ${grid}`}>
                    {b.items.map((it) => (
                      <li key={it.title} data-reveal>
                        <Card item={it} labels={labels} onWhite={onWhite} />
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          }
          case "split":
            return (
              <section key={i} id={b.id} className={cls}>
                <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                  <SectionHead eyebrow={b.eyebrow} title={b.title} />
                  <div>
                    {b.paragraphs.map((p) => (
                      <p key={p} className="mb-5 text-body-lg text-navy-900/80 last:mb-0">
                        {p}
                      </p>
                    ))}
                    {b.points && (
                      <ul className="mt-6 flex flex-col gap-3">
                        {b.points.map((p) => (
                          <li key={p} className="flex items-start gap-3 text-body text-navy-900/80">
                            <CircleCheck size={20} aria-hidden className="mt-0.5 shrink-0 text-success" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </section>
            );
          case "steps":
            return (
              <section key={i} id={b.id} className={cls}>
                <div className="container-x">
                  <SectionHead eyebrow={b.eyebrow} title={b.title} intro={b.intro} />
                  <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {b.items.map((s, k) => (
                      <li key={s.title} data-reveal className={`rounded-card p-7 ring-1 ring-line ${onWhite ? "bg-paper" : "bg-surface"}`}>
                        <span className="text-sm font-extrabold text-flame-700">{String(k + 1).padStart(2, "0")}</span>
                        <h3 className="mt-2 text-title text-navy-900">{s.title}</h3>
                        <p className="mt-2 text-body text-fg-muted">{s.text}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>
            );
          case "faq":
            return (
              <section key={i} id={b.id} className={cls}>
                <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                  <SectionHead title={b.title} />
                  <Faq items={b.items} />
                </div>
              </section>
            );
          case "notice":
            return (
              <section key={i} id={b.id} className={`${onWhite ? "bg-white" : "bg-paper"} py-12 sm:py-16`}>
                <div className="container-x max-w-[900px]">
                  <Notice tone={b.tone} title={b.title} text={b.text} />
                </div>
              </section>
            );
          case "facts":
            return (
              <section key={i} id={b.id} className={cls}>
                <div className="container-x">
                  <SectionHead title={b.title} intro={b.intro} />
                  <dl className="mt-10 grid gap-px overflow-hidden rounded-card bg-line ring-1 ring-line sm:grid-cols-2">
                    {b.items.map((f) => (
                      <div key={f.label} className={`p-6 ${onWhite ? "bg-paper" : "bg-surface"}`}>
                        <dt className="text-caption font-semibold tracking-wide text-fg-muted uppercase">{f.label}</dt>
                        <dd className="mt-1.5 text-body text-navy-900">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>
            );
          case "downloads":
            return (
              <section key={i} id={b.id} className={cls}>
                <div className="container-x">
                  <SectionHead title={b.title} intro={b.intro} />
                  <ul className="mt-10 grid gap-5 sm:grid-cols-3">
                    {b.items.map((d) => (
                      <li key={d.href} className={`flex flex-col rounded-card p-7 ring-1 ring-line ${onWhite ? "bg-paper" : "bg-surface"}`}>
                        <p className="font-bold text-navy-900">{d.label}</p>
                        <p className="mt-1 text-caption text-fg-muted">{d.note}</p>
                        {/* Plain <a>: files are not pages, so next/link must not prefetch them (it requested *.txt RSC payloads → 404). */}
                        <a
                          href={asset(d.href)}
                          download
                          className="mt-5 inline-flex items-center gap-2 self-start rounded-full text-[15px] font-semibold text-link hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        >
                          <Download size={16} aria-hidden /> {d.href.split("/").pop()}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
        }
      })}
    </>
  );
}

/** JSON-LD helper: one or more objects in a single script tag. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
