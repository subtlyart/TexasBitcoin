// Equirectangular projection scaled for Texas's mid-latitude (~31°N), so
// distances read true and site pins sit at their real coordinates.
const LNG_W = -106.65;
const LAT_N = 36.6;
const KX = 53.27; // px per degree longitude (62.3 * cos 31°)
const KY = 62.2; // px per degree latitude

export function projectTexasPoint(lat: number, lng: number): [number, number] {
  return [(lng - LNG_W) * KX, (LAT_N - lat) * KY];
}

// Simplified Texas border, clockwise from the panhandle's NW corner.
const BORDER: [number, number][] = [
  [36.5, -103.04], [36.5, -100.0], [34.56, -100.0], [34.31, -99.38],
  [34.08, -98.55], [33.85, -98.02], [33.74, -97.15], [33.87, -96.6],
  [33.85, -95.75], [33.72, -94.9], [33.55, -94.04], [33.02, -94.04],
  [32.2, -94.04], [31.9, -93.9], [31.4, -93.7], [31.0, -93.53],
  [30.6, -93.62], [30.12, -93.7], [29.77, -93.9], [29.68, -93.84],
  [29.5, -94.35], [29.28, -94.78], [28.95, -95.35], [28.6, -95.95],
  [28.2, -96.5], [27.83, -97.05], [27.35, -97.35], [26.8, -97.35],
  [26.2, -97.2], [25.96, -97.15], [25.88, -97.45], [26.05, -98.05],
  [26.23, -98.55], [26.55, -99.1], [27.0, -99.44], [27.5, -99.5],
  [28.05, -100.0], [28.7, -100.5], [29.1, -100.78], [29.36, -100.9],
  [29.6, -101.4], [29.77, -102.0], [29.55, -102.55], [29.18, -102.85],
  [29.0, -103.15], [29.3, -103.6], [29.56, -104.05], [29.9, -104.55],
  [30.35, -104.85], [30.85, -104.98], [31.2, -105.5], [31.55, -106.15],
  [31.78, -106.53], [32.0, -106.62], [32.0, -103.06],
];

export const TEXAS_BORDER_PATH =
  BORDER.map(([lat, lng], i) => {
    const [x, y] = projectTexasPoint(lat, lng);
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ") + " Z";
