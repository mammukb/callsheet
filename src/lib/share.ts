import {
  compressToEncodedURIComponent,
  decompressFromEncodedURIComponent,
} from "lz-string";
import type { CallSheet } from "./types";

export function encodeSheet(sheet: CallSheet): string {
  return compressToEncodedURIComponent(JSON.stringify(sheet));
}

function isCallSheet(value: unknown): value is CallSheet {
  if (typeof value !== "object" || value === null) return false;

  const sheet = value as Record<string, unknown>;
  return (
    typeof sheet.date === "string" &&
    typeof sheet.location === "string" &&
    typeof sheet.generalCall === "string" &&
    Array.isArray(sheet.scenes) &&
    sheet.scenes.every(
      (scene) =>
        typeof scene === "object" &&
        scene !== null &&
        typeof scene.id === "string" &&
        typeof scene.number === "string" &&
        typeof scene.description === "string" &&
        typeof scene.time === "string",
    ) &&
    Array.isArray(sheet.cast) &&
    sheet.cast.every(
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

export function decodeSheet(str: string): CallSheet | null {
  try {
    const json = decompressFromEncodedURIComponent(str);
    if (json === null) return null;

    const value: unknown = JSON.parse(json);
    return isCallSheet(value) ? value : null;
  } catch {
    return null;
  }
}
