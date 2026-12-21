import Fastify from "fastify";
import cors from "@fastify/cors";
import { z } from "zod";
import type { Catalog } from "./catalog.js";
import { quizSchema } from "./recommend/quiz-schema.js";
import { recommend } from "./recommend/engine.js";

// buildApp does not start a server. Tests call it and use app.inject() to send
// fake HTTP requests in memory; server.ts calls it and listens on a port.
export function buildApp(deps: { catalog: Catalog; webOrigin?: string; logger?: boolean }) {
  const app = Fastify({ logger: deps.logger ?? false });
  app.register(cors, { origin: deps.webOrigin ?? "http://localhost:3000" });

  app.get("/health", async () => ({ ok: true }));

  app.get("/shoes", async (req, reply) => {
    const q = z.object({ maxPriceInr: z.coerce.number().int().positive().optional() }).safeParse(req.query);
    if (!q.success) return reply.code(400).send({ error: "Invalid query", issues: q.error.issues });
    return { shoes: await deps.catalog.list(q.data) };
  });

  app.get<{ Params: { slug: string } }>("/shoes/:slug", async (req, reply) => {
    const shoe = await deps.catalog.bySlug(req.params.slug);
    if (!shoe) return reply.code(404).send({ error: "Shoe not found" });
    return { shoe };
  });

  app.post("/recommendations", async (req, reply) => {
    const parsed = quizSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: "Invalid quiz answers", issues: parsed.error.issues });
    // Let the database drop boots over budget, then score the rest in code.
    const catalog = await deps.catalog.list({ maxPriceInr: parsed.data.budgetInr });
    return { answers: parsed.data, results: recommend(catalog, parsed.data) };
  });

  return app;
}
