import { describe, expect, it } from "vitest";

import { STATUS_CONFIG, STYLES, TRACKS } from "@/lib/constants";

describe("constants", () => {
  it("has 5 tracks", () => {
    expect(TRACKS).toHaveLength(5);
    expect(TRACKS.map((t) => t.value)).toEqual([
      "lifestyle",
      "food",
      "travel",
      "beauty",
      "tech",
    ]);
  });

  it("has 4 styles", () => {
    expect(STYLES).toHaveLength(4);
  });

  it("status config has all 3 statuses", () => {
    expect(Object.keys(STATUS_CONFIG)).toEqual(["draft", "ready", "published"]);
  });
});
