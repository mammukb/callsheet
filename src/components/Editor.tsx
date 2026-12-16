"use client";

import { useState, type FormEvent } from "react";
import type { CallSheet, Cast, Scene } from "../lib/types";

type EditorProps = {
  sheet: CallSheet;
  onChange: (sheet: CallSheet) => void;
};

type SceneDraft = Pick<Scene, "number" | "description" | "time">;
type CastDraft = Pick<Cast, "name" | "character" | "callTime">;

const inputClass =
  "min-h-12 w-full rounded-md border border-slate-400 bg-white px-3 py-2 text-base text-slate-950";

export default function Editor({ sheet, onChange }: EditorProps) {
  const [sceneDraft, setSceneDraft] = useState<SceneDraft>({
    number: "",
    description: "",
    time: "",
  });
  const [castDraft, setCastDraft] = useState<CastDraft>({
    name: "",
    character: "",
    callTime: "",
  });

  function updateShootDay(
    field: "date" | "location" | "generalCall",
    value: string,
  ) {
    onChange({ ...sheet, [field]: value });
  }

  function addScene(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!sceneDraft.number.trim() || !sceneDraft.time) return;

    const scene: Scene = {
      id: crypto.randomUUID(),
      number: sceneDraft.number.trim(),
      description: sceneDraft.description.trim(),
      time: sceneDraft.time,
    };
    onChange({ ...sheet, scenes: [...sheet.scenes, scene] });
    setSceneDraft({ number: "", description: "", time: "" });
  }

  function addCastMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!castDraft.name.trim() || !castDraft.callTime) return;

    const castMember: Cast = {
      id: crypto.randomUUID(),
      name: castDraft.name.trim(),
      character: castDraft.character.trim(),
      callTime: castDraft.callTime,
    };
    onChange({ ...sheet, cast: [...sheet.cast, castMember] });
    setCastDraft({ name: "", character: "", callTime: "" });
  }

  return (
    <div className="space-y-8">
      <section aria-labelledby="shoot-day-heading" className="space-y-4">
        <h2 className="text-xl font-bold" id="shoot-day-heading">
          Shoot day
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1 font-medium">
            <span>Date</span>
            <input
              className={inputClass}
              onChange={(event) => updateShootDay("date", event.target.value)}
              type="date"
              value={sheet.date}
            />
          </label>
          <label className="space-y-1 font-medium">
            <span>Location</span>
            <input
              className={inputClass}
              onChange={(event) => updateShootDay("location", event.target.value)}
              type="text"
              value={sheet.location}
            />
          </label>
          <label className="space-y-1 font-medium sm:col-span-2">
            <span>General call</span>
            <input
              className={inputClass}
              onChange={(event) =>
                updateShootDay("generalCall", event.target.value)
              }
              type="time"
              value={sheet.generalCall}
            />
          </label>
        </div>
      </section>

      <section aria-labelledby="scenes-heading" className="space-y-4">
        <h2 className="text-xl font-bold" id="scenes-heading">
          Scenes
        </h2>
        <form className="space-y-4 rounded-lg border border-slate-300 p-4" onSubmit={addScene}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1 font-medium">
              <span>Scene number</span>
              <input
                className={inputClass}
                onChange={(event) =>
                  setSceneDraft({ ...sceneDraft, number: event.target.value })
                }
                required
                type="text"
                value={sceneDraft.number}
              />
            </label>
            <label className="space-y-1 font-medium">
              <span>Time</span>
              <input
                className={inputClass}
                onChange={(event) =>
                  setSceneDraft({ ...sceneDraft, time: event.target.value })
                }
                required
                type="time"
                value={sceneDraft.time}
              />
            </label>
            <label className="space-y-1 font-medium sm:col-span-2">
              <span>Short description</span>
              <input
                className={inputClass}
                onChange={(event) =>
                  setSceneDraft({
                    ...sceneDraft,
                    description: event.target.value,
                  })
                }
                type="text"
                value={sceneDraft.description}
              />
            </label>
          </div>
          <button
            className="min-h-12 rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!sceneDraft.number.trim() || !sceneDraft.time}
            type="submit"
          >
            Add scene
          </button>
        </form>

        {sheet.scenes.length > 0 && (
          <ul className="divide-y divide-slate-200">
            {sheet.scenes.map((scene) => (
              <li
                className="flex items-center justify-between gap-4 py-3"
                key={scene.id}
              >
                <p>
                  <span className="font-semibold">Scene {scene.number}</span>
                  {scene.description && ` — ${scene.description}`}
                  {scene.time && ` (${scene.time})`}
                </p>
                <button
                  aria-label={`Delete scene ${scene.number}`}
                  className="min-h-12 min-w-12 rounded-md border border-slate-400 px-3 py-2 font-medium"
                  onClick={() =>
                    onChange({
                      ...sheet,
                      scenes: sheet.scenes.filter((item) => item.id !== scene.id),
                    })
                  }
                  type="button"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="cast-heading" className="space-y-4">
        <h2 className="text-xl font-bold" id="cast-heading">
          Cast
        </h2>
        <form className="space-y-4 rounded-lg border border-slate-300 p-4" onSubmit={addCastMember}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1 font-medium">
              <span>Name</span>
              <input
                className={inputClass}
                onChange={(event) =>
                  setCastDraft({ ...castDraft, name: event.target.value })
                }
                required
                type="text"
                value={castDraft.name}
              />
            </label>
            <label className="space-y-1 font-medium">
              <span>Call time</span>
              <input
                className={inputClass}
                onChange={(event) =>
                  setCastDraft({ ...castDraft, callTime: event.target.value })
                }
                required
                type="time"
                value={castDraft.callTime}
              />
            </label>
            <label className="space-y-1 font-medium sm:col-span-2">
              <span>Character</span>
              <input
                className={inputClass}
                onChange={(event) =>
                  setCastDraft({ ...castDraft, character: event.target.value })
                }
                type="text"
                value={castDraft.character}
              />
            </label>
          </div>
          <button
            className="min-h-12 rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!castDraft.name.trim() || !castDraft.callTime}
            type="submit"
          >
            Add cast
          </button>
        </form>

        {sheet.cast.length > 0 && (
          <ul className="divide-y divide-slate-200">
            {sheet.cast.map((castMember) => (
              <li
                className="flex items-center justify-between gap-4 py-3"
                key={castMember.id}
              >
                <p>
                  <span className="font-semibold">{castMember.name}</span>
                  {castMember.character && ` — ${castMember.character}`}
                  {castMember.callTime && ` (${castMember.callTime})`}
                </p>
                <button
                  aria-label={`Delete cast member ${castMember.name}`}
                  className="min-h-12 min-w-12 rounded-md border border-slate-400 px-3 py-2 font-medium"
                  onClick={() =>
                    onChange({
                      ...sheet,
                      cast: sheet.cast.filter((item) => item.id !== castMember.id),
                    })
                  }
                  type="button"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
