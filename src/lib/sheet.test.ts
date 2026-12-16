import { describe, expect, it } from "vitest";
import { decodeSheet, encodeSheet } from "./share";
import { buildTimeline, isTime } from "./sheet";
import type { CallSheet } from "./types";

describe("buildTimeline", () => {
  it("merges scenes and cast calls in time order", () => {
    const sheet: CallSheet = {
      date: "",
      location: "",
      generalCall: "",
      scenes: [
        { id: "s1", number: "2", description: "Night exterior", time: "09:30" },
        { id: "s2", number: "1", description: "Opening", time: "07:00" },
      ],
      cast: [
        { id: "c1", name: "Asha", character: "Mira", callTime: "08:00" },
      ],
    };

    expect(buildTimeline(sheet).map((row) => row.title)).toEqual([
      "Scene 1",
      "Asha",
      "Scene 2",
    ]);
  });

  it("sorts blank times last", () => {
    const sheet: CallSheet = {
      date: "",
      location: "",
      generalCall: "",
      scenes: [
        { id: "s1", number: "1", description: "No time", time: "" },
        { id: "s2", number: "2", description: "Morning", time: "07:00" },
      ],
      cast: [
        { id: "c1", name: "Asha", character: "Mira", callTime: "" },
      ],
    };

    expect(buildTimeline(sheet).map((row) => row.title)).toEqual([
      "Scene 2",
      "Scene 1",
      "Asha",
    ]);
  });
});

describe("isTime", () => {
  it("accepts valid 24-hour times and rejects malformed or out-of-range values", () => {
    expect(isTime("07:30")).toBe(true);
    expect(isTime("7am")).toBe(false);
    expect(isTime("25:00")).toBe(false);
  });
});

describe("share encoding", () => {
  it("round-trips sheets with Malayalam text", () => {
    const sheet: CallSheet = {
      date: "2026-12-15",
      location: "കൊച്ചി",
      generalCall: "07:30",
      scenes: [
        { id: "s1", number: "1", description: "Opening", time: "08:00" },
      ],
      cast: [
        { id: "c1", name: "Asha", character: "Mira", callTime: "07:30" },
      ],
    };

    expect(decodeSheet(encodeSheet(sheet))).toEqual(sheet);
  });

  it("returns null for invalid input", () => {
    expect(decodeSheet("not valid compressed data")).toBeNull();
  });
});
