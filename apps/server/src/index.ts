import { env } from "@04-sql-murder-mystery-drizzle/env/server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { z } from "zod";
import { db } from "@04-sql-murder-mystery-drizzle/db";

const app = new Hono();

app.use(logger());
app.use(
  "/*",
  cors({
    origin: env.CORS_ORIGIN,
    allowMethods: ["GET", "POST", "OPTIONS"],
  })
);

app.get("/", (c) => {
  return c.text("OK");
});

import { serve } from "@hono/node-server";
import { zValidator } from "@hono/zod-validator";

app.get(
  "/report",
  zValidator(
    "query",
    z
      .object({
        id: z.coerce.number().optional(),
        date: z.coerce.number().optional(),
        type: z.string().optional(),
        description: z.string().optional(),
        city: z.string().optional(),
      })
      .refine((obj) => Object.values(obj).some((v) => v !== undefined), {
        message: "Report must include at least one field",
      })
  ),
  async (c) => {
    const { id, date, type, description, city } = c.req.valid("query");
    const mystery = await db.query.crimeSceneReport.findMany({
      where: (table, { eq, and }) =>
        and(
          !!id ? eq(table.id, id) : undefined,
          !!date ? eq(table.date, date) : undefined,
          !!type ? eq(table.type, type) : undefined,
          !!description ? eq(table.description, description) : undefined,
          !!city ? eq(table.city, city) : undefined
        ),
    });
    return c.json(mystery);
  }
);

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
