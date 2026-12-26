# GSD Calculator for Drone Mapping

Ground sample distance (GSD) calculator for drone mapping: GSD, flight height, photo footprint, spacing, photo count, mission time and batteries.

This is the maths behind the free [GSD calculator](https://fpvdrone.racing/tools/gsd-calculator) on fpvdrone.racing, published as plain TypeScript with tests so anyone can read it, check it and reuse it. Texts and number formats are available in English and Romanian.

**Use it online:** <https://fpvdrone.racing/tools/gsd-calculator>

## Estimates only

This calculator gives an estimate for planning only. Check the plan in your flight app and the camera maker's specifications. It is not a survey: cadastral and legal measurements require a licensed surveyor. fpvdrone.racing accepts no liability for decisions or results based on these numbers.

Real results can differ. They depend on:

- Height above the ground, not above the take-off point: slopes, buildings and trees change the real GSD across the site.
- The real focal length and sensor size of your camera; crop modes, digital zoom and video modes change them.
- The image size and aspect ratio set in the camera (for example 4:3 versus 16:9, or reduced resolution).
- Camera tilt: oblique photos have a larger GSD that changes across the frame.
- Motion blur, focus, light, lens distortion and image compression, which lower the detail you can actually use.
- Wind, GPS accuracy and how well the drone holds its height and line.
- Your mapping app and processing settings. GSD is not positional accuracy: that needs ground control points or RTK and a survey workflow.
- The photo count is a rough minimum; edges, turns and extra lines add more.
- The mission time counts the flight lines only: turns, the flight to and from the area, wind and battery swaps add more, and your camera must be able to shoot at the interval shown.

Any app built on this code should show this list and the note next to the numbers, as the site does. `report()` returns both.

## Use it

The package is not on npm. Clone and build:

```sh
git clone https://github.com/fpvdroneracing/gsd-calculator.git
cd gsd-calculator
npm install
npm run build
node examples/run.mjs
```

```js
import { report } from "./dist/index.js";

const r = report({ camera: "phantom4rtk", mode: "height", heightM: 100, areaHa: 10, speedMs: 8, minutesPerBattery: 25 });
for (const row of r.rows) console.log(`${row.label}: ${row.value}`);
console.log(r.disclaimer);
```

Output:

```
GSD: 2.74 cm/px
Flight height: 100.0 m
Photo footprint on the ground: 150.0 × 100.0 m
Distance between photos: 25.0 m
Distance between flight lines: 52.5 m
Photos per hectare (≈): 8
Photos for the area (≈): 76
Time between photos: 3.1 s
Flight lines length (≈): 1.90 km
Time on the lines (≈): 4.0 min
Batteries needed (≈): 1
This calculator gives an estimate for planning only. Check the plan in your flight app and the camera maker's specifications. It is not a survey: cadastral and legal measurements require a licensed surveyor. fpvdrone.racing accepts no liability for decisions or results based on these numbers.
```

`report(input, locale)` checks the input, runs the maths and returns the values, the formatted lines, the factors and the note. `locale` is `"en"` (default) or `"ro"`. If the input is not valid, `ok` is `false` and `message` says what to fix; no number is returned.

### Input

| Field | Type | Meaning |
|---|---|---|
| `camera` | preset id or object | A preset id from `cameraPresets` or `{ sensorWidthMm, sensorHeightMm, focalMm, imageWidthPx, imageHeightPx }` |
| `mode` | `"height"` or `"gsd"` | Start from a flight height or from a target GSD |
| `heightM` | number | Mode `height`: height above the ground, m |
| `targetGsdCm` | number | Mode `gsd`: target GSD, cm/px |
| `frontOverlapPct` | number, optional | Front overlap, 0–94. Default 75 |
| `sideOverlapPct` | number, optional | Side overlap, 0–94. Default 65 |
| `areaHa` | number, optional | Area to map, hectares. Default 1 |
| `speedMs` | number, optional | Flight speed, m/s. With `minutesPerBattery` it adds the mission estimate |
| `minutesPerBattery` | number, optional | Usable minutes of one battery |

`computeGsd(input)` returns the raw values without rounding. The single formulas in [`src/gsd.ts`](src/gsd.ts) are pure functions with no dependencies.

`cameraPresets` holds four DJI cameras. Three of them carry `approximate: true`: DJI does not publish their real focal length, so the value comes from photo metadata in published tests. Check your own camera.

## How it works

- GSD = sensor width (mm) × flight height (m) × 100 ÷ (real focal length (mm) × image width (px)). This is the formula published by photogrammetry software makers such as Pix4D.
- Use the real focal length of the lens, not the 35 mm equivalent printed in most drone brochures; the equivalent value gives a wrong GSD.
- With front and side overlap, the distance between photos is the photo's ground height × (1 − front overlap), and between flight lines the ground width × (1 − side overlap). The calculator assumes the long side of the image runs across the flight line.
- For an area, the length of the flight lines is about the area ÷ the distance between lines. Time on the lines = that length ÷ flight speed, the time between photos = the distance between photos ÷ speed, and the batteries needed = that time ÷ the usable minutes of one battery, rounded up.

Sources:

- [Pix4D: ground sampling distance](https://support.pix4d.com/hc/en-us/articles/202557469)
- [Pix4D: selecting the image acquisition plan](https://support.pix4d.com/hc/en-us/articles/202559809)
- [DJI Enterprise: ground sample distance](https://enterprise-insights.dji.com/blog/ground-sample-distance)

## How the numbers are checked

```sh
npm test
```

- `src/gsd.test.ts` checks the formulas against published reference values.
- `test/site.test.ts` compares the package with the live calculator: `test/site-fixtures.json` holds the result lines that fpvdrone.racing showed for these inputs in each language, and the package must return the same lines, character for character.

## Related

All nine calculators, an MCP server for AI assistants and a Chrome extension live in [fpv-calculators](https://github.com/fpvdroneracing/fpv-calculators). The other calculators on their own:

- [ND Filter Calculator for Drone Video](https://github.com/fpvdroneracing/nd-filter-calculator)
- [FPV Range Calculator](https://github.com/fpvdroneracing/fpv-range-calculator)
- [Drone Flight Time Calculator](https://github.com/fpvdroneracing/drone-flight-time-calculator)
- [Motor KV Calculator: KV to RPM and Tip Speed](https://github.com/fpvdroneracing/motor-kv-calculator)
- [LiPo Battery Calculator](https://github.com/fpvdroneracing/lipo-battery-calculator)
- [Thrust-to-Weight Ratio Calculator for Drones](https://github.com/fpvdroneracing/thrust-to-weight-calculator)
- [FPV Frequency & IMD Calculator](https://github.com/fpvdroneracing/fpv-imd-calculator)
- [Motor Noise & RPM Filter Calculator](https://github.com/fpvdroneracing/motor-noise-filter-calculator)
- [FPV Line of Sight Map](https://github.com/fpvdroneracing/fpv-line-of-sight)

## Privacy

The code runs where you run it. It makes no network requests, reads no files and stores nothing.

## Licence

[MIT](LICENSE)
