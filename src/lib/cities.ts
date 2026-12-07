// Regional views of the canonical events dataset. Meetup and conference records
// refer to their region by its validated display name.

import data from "@/data/events.json";
import { meetups, type Meetup } from "@/lib/events";

export interface CityHub {
  slug: string;
  point: { place: string; lat: number; lng: number };
  name: string;
  region: string;
  published: string;
  summary: string;
  district_slug: string;
  related: { href: string; label: string }[];
  source_url: string;
  source_label: string;
  last_verified: string;
}

export const coordinateSource = data.coordinate_source;
export const cities = data.cities as CityHub[];

export function cityBySlug(slug: string): CityHub | undefined {
  return cities.find((c) => c.slug === slug);
}

export function meetupsForCity(city: CityHub): Meetup[] {
  return meetups.filter((m) => m.metro === city.name);
}

export const meetupRegions = cities.map(hub => ({
  hub, name: hub.name, id: hub.slug, groups: meetupsForCity(hub),
}));

/** Absolute on-site URL to the city hub, used for canonicals and flyer QR codes. */
export function cityPath(city: CityHub): string {
  return `/events/${city.slug}`;
}
