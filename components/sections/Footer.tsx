import Link from "next/link";
import Logo from "../Logo";
import SmartLink from "../SmartLink";
import { localePath, type Dictionary, type Locale } from "@/content";

/** REM-021 (L-05): social icons are removed — no social accounts exist behind
    them, so rendering them as "#" links was fake social proof. They return
    only when real profile URLs are supplied (owner decision). */

/** `alternate`: the same page in the other language (defaults to the other landing page). */
export default function Footer({ t, locale, alternate }: { t: Dictionary; locale: Locale; alternate?: string }) {
  return (
    <footer className="relative overflow-hidden bg-navy-950 pt-24 text-white">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-[30ch] text-[15px] leading-relaxed text-white/55">{t.footer.tagline}</p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {t.footer.columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-bold">{col.title}</h4>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {/* REM-021 (L-05): links without a destination render as plain
                          text, never as a dead "#" link. */}
                      {l.href ? (
                        <SmartLink href={l.href} className="text-[14.5px] text-white/50 transition-colors hover:text-flame-400">
                          {l.label}
                        </SmartLink>
                      ) : (
                        <span className="text-[14.5px] text-white/50">{l.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-8 text-sm text-white/45 sm:flex-row sm:items-center">
          <span>{t.footer.rights}</span>
          {/* REM-021 (L-05): legal links removed — no Terms/Privacy/Cookie pages
              exist. They return as real links only when the pages exist. */}
          <div className="flex items-center gap-6">
            <Link href={alternate ?? localePath[locale === "vi" ? "en" : "vi"]} className="font-semibold text-white/70 hover:text-white">
              {locale === "vi" ? "English" : "Tiếng Việt"}
            </Link>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div
        aria-hidden
        className="pointer-events-none -mb-[0.22em] text-center text-[22vw] leading-none font-extrabold tracking-[-0.06em] whitespace-nowrap select-none"
        style={{
          background: "linear-gradient(180deg, rgb(255 255 255 / .09), rgb(255 255 255 / 0) 85%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        Hi Daniel!
      </div>
    </footer>
  );
}
