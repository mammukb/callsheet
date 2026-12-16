import type { CallSheet } from "./types";

export type TimelineRow = {
  kind: "scene" | "cast";
  time: string;
  title: string;
  detail: string;
};

export function buildTimeline(sheet: CallSheet): TimelineRow[] {
  const rows: TimelineRow[] = [
    ...sheet.scenes.map((scene) => ({
      kind: "scene" as const,
      time: scene.time,
      title: `Scene ${scene.number}`,
      detail: scene.description,
    })),
    ...sheet.cast.map((castMember) => ({
      kind: "cast" as const,
      time: castMember.callTime,
      title: castMember.name,
      detail: castMember.character,
    })),
  ];

  return rows.sort((a, b) => {
    if (!a.time) return b.time ? 1 : 0;
    if (!b.time) return -1;
    return a.time.localeCompare(b.time);
  });
}

export function isTime(t: string): boolean {
  return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t);
}

export function to12h(t: string): string {
  if (!isTime(t)) return t;

  const [hours, minutes] = t.split(":").map(Number);
  const period = hours < 12 ? "AM" : "PM";
  const displayHour = hours % 12 || 12;

  return `${displayHour}:${String(minutes).padStart(2, "0")} ${period}`;
}
