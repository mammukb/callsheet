import { buildTimeline } from "../lib/sheet";
import { to12h } from "../lib/sheet";
import type { CallSheet } from "../lib/types";

type SheetViewProps = {
  sheet: CallSheet;
};

function displayValue(value: string): string {
  return value.trim() || "TBC";
}

export default function SheetView({ sheet }: SheetViewProps) {
  const timeline = buildTimeline(sheet);

  return (
    <article
      aria-label="Call sheet"
      className="call-sheet space-y-8 rounded-xl border border-slate-300 bg-white p-5 shadow-sm sm:p-8"
    >
      <header className="space-y-4 border-b border-slate-300 pb-6">
        <h1 className="text-3xl font-bold tracking-tight">Call Sheet</h1>
        <div className="grid gap-3 text-lg sm:grid-cols-2">
          <p>
            <span className="font-semibold">Date: </span>
            {displayValue(sheet.date)}
          </p>
          <p>
            <span className="font-semibold">Location: </span>
            {displayValue(sheet.location)}
          </p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-slate-600">
            General call
          </p>
          <p className="text-4xl font-bold">
            {sheet.generalCall ? to12h(sheet.generalCall) : "TBC"}
          </p>
        </div>
      </header>

      <section aria-label="Schedule">
        {timeline.length === 0 ? (
          <p className="py-2 text-lg">Add your first scene or cast member.</p>
        ) : (
          <ol className="divide-y divide-slate-200">
            {timeline.map((row, index) => (
              <li
                className="grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] gap-3 py-4 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-5"
                key={`${row.kind}-${row.title}-${row.time}-${index}`}
              >
                <time className="pt-1 text-base font-semibold tabular-nums">
                  {row.time ? to12h(row.time) : "TBC"}
                </time>
                <div className="min-w-0">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="rounded bg-slate-200 px-2 py-0.5 text-xs font-bold tracking-wide">
                      {row.kind === "scene" ? "SCENE" : "CAST"}
                    </span>
                    <h2 className="break-words text-lg font-bold">{row.title}</h2>
                  </div>
                  {row.detail && (
                    <p className="break-words text-base text-slate-700">
                      {row.detail}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>
    </article>
  );
}
