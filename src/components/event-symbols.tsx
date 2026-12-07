import type { CityHub } from "@/lib/cities";
import { projectTexasPoint, TEXAS_BORDER_PATH } from "@/lib/texas-map-geometry";

const paths = {
  meetup: "M3 18v-2a4 4 0 0 1 8 0v2m2 0v-2a4 4 0 0 1 8 0v2M7 5a2.5 2.5 0 1 0 .01 0m10 0a2.5 2.5 0 1 0 .01 0",
  builder: "m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16",
  conference: "M4 5h16v12H4zM8 21l4-4 4 4M8 9h8m-8 4h5",
  flyer: "M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h6",
  spanish: "M3 4h18v12H10l-5 4v-4H3zM7 8h10m-10 4h6",
};
export function EventSymbol({ kind }: { kind: keyof typeof paths }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ aspectRatio: "1" }} className="event-symbol">
    <title>{kind}</title><desc>Directory symbol beside its text label.</desc>
    <path d={paths[kind]} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

export function MetroBadge({ city }: { city: CityHub }) {
  const [x,y] = projectTexasPoint(city.point.lat, city.point.lng);
  return <svg className="metro-badge" width="48" height="48" viewBox="-30 -30 760 740" style={{ aspectRatio: "1" }} role="img" aria-label={city.name + " locator"}>
    <title>{city.name}</title><desc>{city.point.place} reference point within Texas.</desc>
    <path d={TEXAS_BORDER_PATH} fill="none" stroke="currentColor" strokeWidth="19" />
    <circle cx={x} cy={y} r="40" fill="currentColor"/>
  </svg>;
}
