import type { PricePreviewRow } from "@/types/domain";

/** Illustration only. Real prices arrive with price comparison (M4). */
export const PRICE_PREVIEW: readonly PricePreviewRow[] = [
  { id: "store", seller: "Sports store near you", detail: "1.2 km away · in stock", price: 7499 },
  {
    id: "online-a",
    seller: "Online shop A",
    detail: "Delivery in 2 days",
    price: 6999,
    best: true,
  },
  { id: "online-b", seller: "Online shop B", detail: "Delivery in 4 days", price: 7299 },
];
