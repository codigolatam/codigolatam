import { describe, expect, it } from "vitest";

import { directory, media } from "./media";

describe("media directory", () => {
  it("shows exactly the launched media", () => {
    expect(directory()).toEqual(media.filter((item) => item.launched));
  });
});
