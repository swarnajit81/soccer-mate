// Types the web app expects back from the API. They mirror apps/api; in a later
// milestone we can share them through a common package instead of copying.
export type QuizAnswers = {
  position: "goalkeeper" | "defender" | "midfielder" | "winger" | "striker";
  surface: "natural_grass" | "artificial_grass" | "hard_ground" | "turf" | "indoor";
  footWidth: "narrow" | "standard" | "wide";
  playStyle: "speed" | "control" | "power" | "all_round";
  budgetInr: number;
};

export type Recommendation = {
  score: number;
  soleplate: string;
  reasons: string[];
  shoe: { slug: string; brand: string; model: string; tier: string; priceInr: number; fit: string; upper: string };
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export async function getRecommendations(answers: QuizAnswers): Promise<Recommendation[]> {
  const res = await fetch(`${API_URL}/recommendations`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(answers),
  });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return (await res.json()).results;
}
