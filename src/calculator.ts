// Generated from the fpv-calculators core (https://github.com/fpvdroneracing/fpv-calculators). Do not edit by hand.
// Input checks, result lines with the rounding and wording of fpvdrone.racing/tools/gsd-calculator, and `report`.
import { flightPlan, footprint, gsdCm, heightForGsd, missionEstimate, type CameraSpec, type FlightPlan, type MissionEstimate } from "./gsd.js";
import { cameraPresets } from "./camera-presets.js";
import { LABELS } from "./labels.js";
import { TEXTS, type Locale } from "./texts.js";

export type ComputeError = "invalid" | "overlapInvalid" | "usableInvalid" | "rateInvalid" | "packsInvalid";
export type Computed<T> = { ok: true; value: T } | { ok: false; error: ComputeError };

const bad = (error: ComputeError = "invalid"): { ok: false; error: ComputeError } => ({ ok: false, error });
const num = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const pos = (v: unknown): v is number => num(v) && v > 0;

export interface GsdInput {
  camera: CameraSpec | string; // a camera spec, or the id of a preset from cameraPresets
  mode: "height" | "gsd";
  heightM?: number; // mode "height": flight height above the ground
  targetGsdCm?: number; // mode "gsd": wanted GSD in cm/px
  frontOverlapPct?: number; // 0–94, default 75
  sideOverlapPct?: number; // 0–94, default 65
  areaHa?: number; // default 1
  speedMs?: number; // flight speed; with minutesPerBattery it adds the mission estimate
  minutesPerBattery?: number; // usable minutes of one battery
}

export interface GsdResult {
  gsdCm: number;
  heightM: number;
  footprint: { widthM: number; heightM: number };
  plan: FlightPlan;
  areaHa: number;
  photosTotal: number;
  mission: MissionEstimate | null; // null when area, speed or minutes per battery is missing
  approximatePreset: boolean; // true when the preset's focal length is not an official figure
}

export function computeGsd(i: GsdInput): Computed<GsdResult> {
  const preset = typeof i.camera === "string" ? cameraPresets.find((p) => p.id === i.camera) : undefined;
  if (typeof i.camera === "string" && !preset) return bad();
  const c = preset ?? i.camera;
  if (typeof c !== "object" || c === null) return bad();
  const cam: CameraSpec = {
    sensorWidthMm: c.sensorWidthMm,
    sensorHeightMm: c.sensorHeightMm,
    focalMm: c.focalMm,
    imageWidthPx: c.imageWidthPx,
    imageHeightPx: c.imageHeightPx,
  };
  const front = i.frontOverlapPct ?? 75;
  const side = i.sideOverlapPct ?? 65;
  const areaHa = i.areaHa ?? 1;
  const camOk = Object.values(cam).every(pos);
  const overlapOk = num(front) && num(side) && front >= 0 && front <= 94 && side >= 0 && side <= 94;
  if (camOk && !overlapOk) return bad("overlapInvalid");
  if (!camOk || !num(areaHa) || areaHa < 0) return bad();
  const input = i.mode === "height" ? i.heightM : i.mode === "gsd" ? i.targetGsdCm : undefined;
  if (!pos(input)) return bad();
  const heightM = i.mode === "height" ? input : heightForGsd(cam, input);
  const plan = flightPlan(cam, heightM, front / 100, side / 100);
  return {
    ok: true,
    value: {
      gsdCm: gsdCm(cam, heightM),
      heightM,
      footprint: footprint(cam, heightM),
      plan,
      areaHa,
      photosTotal: Math.round(plan.photosPerHectare * areaHa),
      mission: areaHa > 0 && pos(i.speedMs) && pos(i.minutesPerBattery) ? missionEstimate(areaHa, plan, i.speedMs, i.minutesPerBattery) : null,
      approximatePreset: preset?.approximate ?? false,
    },
  };
}

export interface Row { label: string; value: string }
export interface Lines { rows: Row[]; notes: string[] }

const tag = (l: Locale) => (l === "ro" ? "ro-RO" : "en-GB");
const fmt = (l: Locale, n: number, digits: number) =>
  new Intl.NumberFormat(tag(l), { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);

/** Fills "{name}" and "{name, plural, one {# x} other {# y}}" placeholders. */
export function fill(template: string, values: Record<string, number>, locale: Locale): string {
  const plural = template.replace(/\{(\w+), plural, ((?:\w+ \{[^{}]*\}\s*)+)\}/g, (_, name: string, forms: string) => {
    const n = values[name];
    const map: Record<string, string> = {};
    for (const m of forms.matchAll(/(\w+) \{([^{}]*)\}/g)) map[m[1]] = m[2];
    const form = map[new Intl.PluralRules(tag(locale)).select(n)] ?? map.other ?? "";
    return form.replace(/#/g, String(n));
  });
  return plural.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name]));
}

export function gsdLines(r: GsdResult, l: Locale): Lines {
  const t = LABELS[l].gsd;
  return {
    rows: [
      { label: t.gsdResult, value: `${fmt(l, r.gsdCm, 2)} ${t.gsdUnit}` },
      { label: t.heightResult, value: `${fmt(l, r.heightM, 1)} m` },
      { label: t.footprint, value: `${fmt(l, r.footprint.widthM, 1)} × ${fmt(l, r.footprint.heightM, 1)} m` },
      { label: t.photoSpacing, value: `${fmt(l, r.plan.photoSpacingM, 1)} m` },
      { label: t.lineSpacing, value: `${fmt(l, r.plan.lineSpacingM, 1)} m` },
      { label: t.perHectare, value: fmt(l, Math.round(r.plan.photosPerHectare), 0) },
      { label: t.photosTotal, value: fmt(l, r.photosTotal, 0) },
      ...(r.mission
        ? [
            { label: t.photoInterval, value: `${fmt(l, r.mission.photoIntervalS, 1)} s` },
            { label: t.pathLength, value: `${fmt(l, r.mission.pathKm, 2)} km` },
            { label: t.missionTime, value: `${fmt(l, r.mission.flightMin, 1)} min` },
            { label: t.batteries, value: fmt(l, r.mission.batteries, 0) },
          ]
        : []),
    ],
    notes: [...(r.approximatePreset ? [t.approximate] : []), ...(r.mission ? [t.missionNote] : [])],
  };
}

export interface Report {
  title: string;
  ok: boolean;
  /** Present when ok is false: what to fix. */
  message?: string;
  values?: GsdResult;
  rows: Row[];
  notes: string[];
  factorsTitle: string;
  factors: readonly string[];
  disclaimer: string;
  url: string;
}

/** Checks the input, runs the maths and returns the values, the formatted lines, the factors that change real results and the no-liability note. */
export function report(input: GsdInput, locale: Locale = "en"): Report {
  const text = TEXTS[locale];
  const base = { title: text.title, factorsTitle: text.factorsTitle, factors: text.factors, disclaimer: text.disclaimer, url: TEXTS.url[locale] };
  const c: Computed<GsdResult> = typeof input === "object" && input !== null ? computeGsd(input) : { ok: false, error: "invalid" };
  if (!c.ok) {
    const L = LABELS[locale];
    return { ...base, ok: false, message: c.error === "overlapInvalid" ? L.gsd.overlapInvalid : L.invalid, rows: [], notes: [] };
  }
  return { ...base, ok: true, values: c.value, ...gsdLines(c.value, locale) };
}
