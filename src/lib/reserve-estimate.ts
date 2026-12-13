export type ShareRange = { minimum: number; maximum: number };

export function estimatePosition(shares: ShareRange, price: number) {
  return {
    low_usd: Math.round(shares.minimum * price),
    high_usd: Math.round(shares.maximum * price),
  };
}
