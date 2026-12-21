import { buildApp } from "./app.js";
import { createDb } from "./db/client.js";
import { postgresCatalog } from "./catalog.js";

const { db } = createDb();
const app = buildApp({ catalog: postgresCatalog(db), webOrigin: process.env.WEB_ORIGIN, logger: true });
await app.listen({ port: Number(process.env.PORT ?? 4000), host: "0.0.0.0" });
