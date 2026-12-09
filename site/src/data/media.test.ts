import { describe, expect, it } from "vitest";

import { directory, media, type Media } from "./media";

const sample: Media[] = [
  {
    name: "uno.dev",
    url: "https://uno.dev",
    focus: "Uno",
    audience: "Todos",
    launched: true,
  },
  {
    name: "dos.dev",
    url: "https://dos.dev",
    focus: "Dos",
    audience: "Todos",
    launched: false,
  },
  {
    name: "tres.dev",
    url: "https://tres.dev",
    focus: "Tres",
    audience: "Todos",
    launched: true,
  },
];

describe("media directory", () => {
  it("keeps only the launched media, in their declared order", () => {
    expect(directory(sample).map((item) => item.name)).toEqual([
      "uno.dev",
      "tres.dev",
    ]);
  });

  it("is empty when no medium is launched", () => {
    const none = sample.map((item) => ({ ...item, launched: false }));
    expect(directory(none)).toEqual([]);
  });

  it("lists no unlaunched medium from the portfolio", () => {
    const names = directory().map((item) => item.name);
    for (const item of media.filter((entry) => !entry.launched)) {
      expect(names).not.toContain(item.name);
    }
  });
});

describe("media feeds", () => {
  it.each(
    media
      .filter((item) => item.feed !== undefined)
      .map((item) => [item.name, item.feed]),
  )("%s reads its feed over https", (_name, feed) => {
    expect(new URL(feed as string).protocol).toBe("https:");
  });

  it("reads the feed of every launched medium", () => {
    for (const item of directory()) {
      expect(item.feed, item.name).toBeDefined();
    }
  });
});

describe("media urls", () => {
  it.each(media.map((item) => [item.name, item.url]))(
    "%s is an https origin without path or trailing slash",
    (_name, url) => {
      const parsed = new URL(url);
      expect(parsed.protocol).toBe("https:");
      expect(url).toBe(parsed.origin);
      expect(url).not.toMatch(/\s/);
    },
  );
});
