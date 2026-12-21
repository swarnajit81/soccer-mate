"use client";

import { useState } from "react";
import { getRecommendations, type QuizAnswers, type Recommendation } from "../lib/api";

type Option<T extends string> = { value: T; label: string };

const QUESTIONS = {
  position: {
    title: "Where do you play?",
    options: [
      { value: "goalkeeper", label: "Goalkeeper" },
      { value: "defender", label: "Defender" },
      { value: "midfielder", label: "Midfielder" },
      { value: "winger", label: "Winger" },
      { value: "striker", label: "Striker" },
    ],
  },
  surface: {
    title: "What do you play on most?",
    options: [
      { value: "natural_grass", label: "Grass pitch" },
      { value: "artificial_grass", label: "Artificial grass (long, with rubber bits)" },
      { value: "hard_ground", label: "Hard, dry ground" },
      { value: "turf", label: "Short turf / 5-a-side" },
      { value: "indoor", label: "Indoor court" },
    ],
  },
  footWidth: {
    title: "How wide are your feet?",
    options: [
      { value: "narrow", label: "Narrow" },
      { value: "standard", label: "Normal" },
      { value: "wide", label: "Wide" },
    ],
  },
  playStyle: {
    title: "What is your game?",
    options: [
      { value: "speed", label: "Pace and running in behind" },
      { value: "control", label: "Passing and close control" },
      { value: "power", label: "Shooting and tackling" },
      { value: "all_round", label: "A bit of everything" },
    ],
  },
} satisfies Record<string, { title: string; options: Option<string>[] }>;

const BUDGETS = [2000, 5000, 8000, 12000, 20000, 30000];
const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function Quiz() {
  const [answers, setAnswers] = useState<QuizAnswers>({
    position: "midfielder",
    surface: "turf",
    footWidth: "standard",
    playStyle: "all_round",
    budgetInr: 8000,
  });
  const [results, setResults] = useState<Recommendation[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      setResults(await getRecommendations(answers));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form onSubmit={submit}>
        {(Object.keys(QUESTIONS) as (keyof typeof QUESTIONS)[]).map((key) => (
          <fieldset key={key}>
            <legend>{QUESTIONS[key].title}</legend>
            <div className="chips">
              {QUESTIONS[key].options.map((o) => (
                <label key={o.value} className={answers[key] === o.value ? "chip on" : "chip"}>
                  <input
                    type="radio"
                    name={key}
                    value={o.value}
                    checked={answers[key] === o.value}
                    onChange={() => setAnswers({ ...answers, [key]: o.value })}
                  />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <fieldset>
          <legend>Your budget</legend>
          <div className="chips">
            {BUDGETS.map((b) => (
              <label key={b} className={answers.budgetInr === b ? "chip on" : "chip"}>
                <input type="radio" name="budget" checked={answers.budgetInr === b} onChange={() => setAnswers({ ...answers, budgetInr: b })} />
                Up to {inr.format(b)}
              </label>
            ))}
          </div>
        </fieldset>
        <button type="submit" disabled={loading}>
          {loading ? "Finding boots..." : "Show my top 5"}
        </button>
      </form>

      {error && <p className="error">{error}. Is the API running on port 4000?</p>}

      {results && (
        <section>
          <h2>Your top {results.length}</h2>
          {results.length === 0 && <p>No boots match. Try a higher budget or a different surface.</p>}
          <ol className="results">
            {results.map((r) => (
              <li key={r.shoe.slug}>
                <div className="row">
                  <strong>
                    {r.shoe.brand} {r.shoe.model} {r.shoe.tier} ({r.soleplate})
                  </strong>
                  <span className="score">{Math.round(r.score)}</span>
                </div>
                <div className="price">{inr.format(r.shoe.priceInr)} approx. MRP</div>
                <ul>
                  {r.reasons.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}
