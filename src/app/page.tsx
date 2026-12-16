"use client";

import { useEffect, useState } from "react";
import Editor from "../components/Editor";
import SheetView from "../components/SheetView";
import { decodeSheet, encodeSheet } from "../lib/share";
import { emptySheet, type CallSheet } from "../lib/types";

type Mode = "loading" | "edit" | "view";

const STORAGE_KEY = "callsheet:v1";

function isStoredSheet(value: unknown): value is CallSheet {
  if (typeof value !== "object" || value === null) return false;

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.date === "string" &&
    typeof candidate.location === "string" &&
    typeof candidate.generalCall === "string" &&
    Array.isArray(candidate.scenes) &&
    candidate.scenes.every(
      (scene) =>
        typeof scene === "object" &&
        scene !== null &&
        typeof scene.id === "string" &&
        typeof scene.number === "string" &&
        typeof scene.description === "string" &&
        typeof scene.time === "string",
    ) &&
    Array.isArray(candidate.cast) &&
    candidate.cast.every(
      (castMember) =>
        typeof castMember === "object" &&
        castMember !== null &&
        typeof castMember.id === "string" &&
        typeof castMember.name === "string" &&
        typeof castMember.character === "string" &&
        typeof castMember.callTime === "string",
    )
  );
}

export default function Home() {
  const [mode, setMode] = useState<Mode>("loading");
  const [sheet, setSheet] = useState<CallSheet>(emptySheet);
  const [copyStatus, setCopyStatus] = useState("");

  useEffect(() => {
    const sharedData = window.location.hash.match(/^#d=(.+)$/)?.[1];
    const sharedSheet = sharedData ? decodeSheet(sharedData) : null;

    if (sharedSheet) {
      setSheet(sharedSheet);
      setMode("view");
      return;
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isStoredSheet(parsed)) setSheet(parsed);
      }
    } catch {
      setSheet(emptySheet);
    }

    setMode("edit");
  }, []);

  useEffect(() => {
    if (mode === "edit") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sheet));
    }
  }, [mode, sheet]);

  useEffect(() => {
    if (!copyStatus) return;

    const timeout = window.setTimeout(() => setCopyStatus(""), 2000);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  async function copyShareLink() {
    const link = `${window.location.origin}${window.location.pathname}#d=${encodeSheet(sheet)}`;

    try {
      await navigator.clipboard.writeText(link);
      setCopyStatus("Share link copied.");
    } catch {
      setCopyStatus("Could not copy the share link.");
    }
  }

  if (mode === "loading") {
    return (
      <main className="mx-auto max-w-2xl px-4 py-10" aria-busy="true">
        <p className="text-lg">Loading call sheet…</p>
      </main>
    );
  }

  if (mode === "view") {
    return (
      <main className="mx-auto max-w-2xl space-y-6 px-4 py-8">
        <SheetView sheet={sheet} />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl space-y-8 px-4 py-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Call Sheet Builder</h1>
        <div className="flex flex-wrap gap-2">
          <button
            className="min-h-12 rounded-lg border border-slate-400 px-4 py-2 font-semibold"
            onClick={copyShareLink}
            type="button"
          >
            Copy share link
          </button>
          <button
            className="min-h-12 rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white"
            onClick={() => window.print()}
            type="button"
          >
            Print
          </button>
        </div>
        {copyStatus && (
          <p className="w-full text-sm" role="status">
            {copyStatus}
          </p>
        )}
      </div>

      <section className="no-print">
        <Editor sheet={sheet} onChange={setSheet} />
      </section>
      <SheetView sheet={sheet} />
    </main>
  );
}
