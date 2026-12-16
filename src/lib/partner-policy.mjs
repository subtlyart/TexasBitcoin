// Closed inventory. A path in partner data cannot create a placement.
export const inventory = {
  "/where-to-buy-bitcoin-texas": ["exchange"],
  "/texas-online-casino": ["sweepstakes", "crypto-casino"],
  "/buy-and-hold-bitcoin-texas": ["exchange"],
  "/bitcoin-taxes-texas": ["other"],
  "/accepting-bitcoin-texas": ["other", "hardware"],
};

export function eligible(partner, path, today = new Date().toISOString().slice(0, 10)) {
  const age = Date.parse(today) - Date.parse(partner.last_verified);
  return partner.status === "live" && age >= 0 && age <= 90 * 86400000 &&
    Object.hasOwn(inventory, path) && inventory[path].includes(partner.category) &&
    partner.allowed_paths.includes(path) && !partner.excluded_paths.includes(path);
}

export function destination(partner) {
  const url = new URL(partner.url);
  if (url.protocol !== "https:" || url.username || url.password) throw Error("Invalid partner destination");
  if (partner.code) url.searchParams.set("code", partner.code);
  for (const [key, value] of Object.entries(partner.utm)) url.searchParams.set(key, value);
  url.searchParams.set("utm_source", "texasbitcoin");
  return url.href;
}
