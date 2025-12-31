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
    z.object({
      date: z.coerce.number().optional(),
      type: z.string().optional(),
      city: z.string().optional(),
    })
  ),
  async (c) => {
    const { date, type, city } = c.req.valid("query");
    // const mystery = await prisma.crime_scene_report.findMany({
    //   where: {
    //     date,
    //     type,
    //     city,
    //   },
    // });
    const mystery = await db.query.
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
