"use client";

// Error state for an unexpected rendering failure. The not-found page is error-404/ (see build.mjs).
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="main" className="grid min-h-screen place-items-center bg-paper px-6 text-center">
      <div>
        <h1 className="heading-lg text-navy-900">Đã có lỗi xảy ra · Something went wrong</h1>
        <p className="mt-4 text-fg-muted">Vui lòng thử lại. · Please try again.</p>
        <button type="button" onClick={reset} className="btn-secondary mt-8">
          Thử lại · Retry
        </button>
      </div>
    </main>
  );
}
