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
  }),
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
      }),
  ),
  async (c) => {
    const { id, date, type, description, city } = c.req.valid("query");
    const mystery = await db.query.crimeSceneReport.findMany({
      where: (table, { eq, and }) =>
        and(
          id ? eq(table.id, id) : undefined,
          date ? eq(table.date, date) : undefined,
          type ? eq(table.type, type) : undefined,
          description ? eq(table.description, description) : undefined,
          city ? eq(table.city, city) : undefined,
        ),
    });
    return c.json(mystery);
  },
);

const WitnessSchema = z
  .array(
    z
      .object({
        id: z.coerce.number().optional(),
        name: z.string().optional(),
        license_id: z.coerce.number().optional(),
        address_number: z.coerce.number().optional(),
        address_street_name: z.string().optional(),
        ssn: z.string().optional(),
      })
      .refine((obj) => Object.values(obj).some((v) => v !== undefined), {
        message: "Witness must include at least one field",
      }),
  )
  .nonempty("At least one witness is required");

app.post("/witness", zValidator("json", WitnessSchema), async (c) => {
  const data = c.req.valid("json");
  const witnesses = await Promise.all(
    data.map((witness) => {
      return db.query.person.findFirst({
        where: (table, { eq, like, and }) =>
          and(
            witness.id ? eq(table.id, witness.id) : undefined,
            witness.name ? like(table.name, `%${witness.name}%`) : undefined,
            witness.license_id ? eq(table.licenseId, witness.license_id) : undefined,
            witness.address_number ? eq(table.addressNumber, witness.address_number) : undefined,
            witness.address_street_name
              ? like(table.addressStreetName, `%${witness.address_street_name}%`)
              : undefined,
            witness.ssn ? eq(table.ssn, witness.ssn) : undefined,
          ),
        with: {
          interviews: true,
          driversLicense: true,
          income: true,
          facebookEventCheckins: true,
          getFitNowMembers: {
            with: {
              getFitNowCheckIns: true,
            },
          },
        },
        orderBy: (table, { desc }) => desc(table.addressNumber),
      });
    }),
  );
  const filteredWitnesses = witnesses.filter((witness) => !!witness);
  return c.json(filteredWitnesses);
});

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
