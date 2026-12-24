import { vi } from "vitest";
import { EVENTS, META_EVENTS, metaEventsFor, track } from "../analytics";

describe("metaEventsFor", () => {
  it("maps a daily start to the daily event plus the union event", () => {
    expect(metaEventsFor(EVENTS.gameStart, { game_mode: "daily", challenge_number: 12 })).toEqual([
      "Spendle_Daily_Start",
      "Spendle_start",
    ]);
  });

  it("maps an endless start to the endless event plus the union event", () => {
    expect(metaEventsFor(EVENTS.gameStart, { game_mode: "endless" })).toEqual(["Spendle_Endless_start", "Spendle_start"]);
  });

  it("maps a completion, daily or endless, to Spendle_Complete", () => {
    expect(metaEventsFor(EVENTS.gameComplete, { game_mode: "daily" })).toEqual(["Spendle_Complete"]);
    expect(metaEventsFor(EVENTS.gameComplete, { game_mode: "endless" })).toEqual(["Spendle_Complete"]);
  });

  it("ignores events it doesn't know", () => {
    expect(metaEventsFor("something_else", {})).toEqual([]);
  });

  it("keeps the exact event names Ads Manager will see", () => {
    expect(Object.values(META_EVENTS)).toEqual(["Spendle_Daily_Start", "Spendle_Endless_start", "Spendle_start", "Spendle_Complete"]);
  });
});

describe("track() in production", () => {
  const fbq = vi.fn();
  const gtag = vi.fn();

  beforeEach(() => {
    vi.stubEnv("DEV", false);
    fbq.mockClear();
    gtag.mockClear();
    Object.assign(window, { fbq, gtag });
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    delete (window as unknown as Record<string, unknown>).fbq;
    delete (window as unknown as Record<string, unknown>).gtag;
  });

  it("sends GA once and Meta twice for a daily start, with the same params", () => {
    const params = { game_mode: "daily", challenge_number: 12 };
    track(EVENTS.gameStart, params);
    expect(gtag).toHaveBeenCalledWith("event", "spendle_game_start", params);
    expect(fbq.mock.calls).toEqual([
      ["trackCustom", "Spendle_Daily_Start", params],
      ["trackCustom", "Spendle_start", params],
    ]);
  });

  it("sends Spendle_Complete with the score params", () => {
    const params = { game_mode: "endless", score: 3200, rounds_missed: 0, rounds_excellent: 3, duration_sec: 88 };
    track(EVENTS.gameComplete, params);
    expect(fbq.mock.calls).toEqual([["trackCustom", "Spendle_Complete", params]]);
  });

  it("doesn't throw when the pixel is blocked", () => {
    delete (window as unknown as Record<string, unknown>).fbq;
    expect(() => track(EVENTS.gameStart, { game_mode: "daily" })).not.toThrow();
    expect(gtag).toHaveBeenCalled();
  });
});
