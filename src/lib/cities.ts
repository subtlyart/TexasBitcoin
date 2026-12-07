// City hubs: typed access to src/data/cities.json, joined to the meetup
// directory in lib/events.ts on `metro`. The JSON holds only city context;
// meetups stay in one place so a group is never listed twice.

import data from "@/data/cities.json";
import { meetups, type Meetup, type Metro } from "@/lib/events";

export interface CityHub {
  slug: string;
  point: { place: string; lat: number; lng: number };
  name: string;
  metro: Metro | null;
  region: string;
  published: string;
  summary: string;
  district_slug: string;
  related: { href: string; label: string }[];
  source_url: string;
  source_label: string;
  last_verified: string;
}

export const CITIES_LAST_VERIFIED: string = data.last_verified;
export const coordinateSource = data.coordinate_source;
export const cities = data.cities as CityHub[];

export function cityBySlug(slug: string): CityHub | undefined {
  return cities.find((c) => c.slug === slug);
}

export function meetupsForCity(city: CityHub): Meetup[] {
  return city.metro ? meetups.filter((m) => m.metro === city.metro) : [];
}

export const meetupRegions = cities.map(hub => ({
  hub, name: hub.name, id: hub.slug, groups: meetupsForCity(hub),
}));

/** Absolute on-site URL to the city hub, used for canonicals and flyer QR codes. */
export function cityPath(city: CityHub): string {
  return `/events/${city.slug}`;
}
