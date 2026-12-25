import { describe, expect, it } from "vitest";
import { flightPlan, footprint, gsdCm, heightForGsd, missionEstimate, type CameraSpec } from "./gsd";

// Phantom 4 Pro class camera: 1-inch 13.2 mm wide sensor, 8.8 mm real focal length, 5472 px wide.
const ONE_INCH: CameraSpec = { sensorWidthMm: 13.2, sensorHeightMm: 8.8, focalMm: 8.8, imageWidthPx: 5472, imageHeightPx: 3648 };

describe("GSD maths", () => {
  it("1-inch 8.8 mm at 100 m ≈ 2.74 cm/px (widely published reference)", () => {
    expect(gsdCm(ONE_INCH, 100)).toBeCloseTo(2.74, 2);
  });
  it("Pix4D worked example: 6.17 mm sensor, 5 mm lens, 4000 px, 5 cm/px → 162.07 m", () => {
    const pix4d: CameraSpec = { sensorWidthMm: 6.17, sensorHeightMm: 4.6275, focalMm: 5, imageWidthPx: 4000, imageHeightPx: 3000 };
    expect(heightForGsd(pix4d, 5)).toBeCloseTo(162.07, 2);
    expect(gsdCm(pix4d, 162.07)).toBeCloseTo(5.0, 3);
  });
  it("4/3 sensor 17.3 mm, 12.29 mm lens, 5280 px at 100 m ≈ 2.67 cm/px", () => {
    const m3e: CameraSpec = { sensorWidthMm: 17.3, sensorHeightMm: 13.0, focalMm: 12.29, imageWidthPx: 5280, imageHeightPx: 3956 };
    expect(gsdCm(m3e, 100)).toBeCloseTo(2.67, 2);
  });
  it("height for a target GSD is the inverse", () => {
    expect(heightForGsd(ONE_INCH, gsdCm(ONE_INCH, 73))).toBeCloseTo(73, 8);
  });
  it("footprint and spacing", () => {
    const f = footprint(ONE_INCH, 100);
    expect(f.widthM).toBeCloseTo(150, 0);
    expect(f.heightM).toBeCloseTo(100, 0);
    const p = flightPlan(ONE_INCH, 100, 0.8, 0.7);
    expect(p.photoSpacingM).toBeCloseTo(20, 0);
    expect(p.lineSpacingM).toBeCloseTo(45, 0);
    expect(p.photosPerHectare).toBeCloseTo(10_000 / (p.photoSpacingM * p.lineSpacingM), 8);
  });
  it("mission: 10 ha at 100 m, 80/70 % overlap, 5 m/s → 2.22 km of lines, 7.4 min, a photo every 4 s", () => {
    const p = flightPlan(ONE_INCH, 100, 0.8, 0.7);
    const m = missionEstimate(10, p, 5, 20);
    expect(m.pathKm).toBeCloseTo(100_000 / p.lineSpacingM / 1000, 8);
    expect(m.pathKm).toBeCloseTo(2.22, 2);
    expect(m.flightMin).toBeCloseTo(7.41, 2);
    expect(m.photoIntervalS).toBeCloseTo(4.0, 1);
    expect(m.batteries).toBe(1);
    expect(missionEstimate(100, p, 5, 20).batteries).toBe(4); // 74.1 min ÷ 20
    expect(() => missionEstimate(10, p, 0, 20)).toThrow();
  });
  it("rejects nonsense", () => {
    expect(() => gsdCm(ONE_INCH, 0)).toThrow();
    expect(() => flightPlan(ONE_INCH, 100, 1, 0.5)).toThrow();
  });
});
