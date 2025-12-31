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
      where: {
        id: id,
        date: date,
        type: type,
        description: description,
        city: city,
      },
    });
    return c.json(mystery);
  }
);

const PersonSchema = z
  .array(
    z
      .object({
        id: z.coerce.number().optional(),
        name: z.string().optional(),
        license_id: z.coerce.number().optional(),
        address_number: z.coerce.number().optional(),
        address_street_name: z.string().optional(),
      })
      .refine((obj) => Object.values(obj).some((v) => v !== undefined), {
        message: "Witness must include at least one field",
      })
  )
  .nonempty("At least one witness is required");

app.post("/person", zValidator("json", PersonSchema), async (c) => {
  const data = c.req.valid("json");
  const witnesses = await Promise.all(
    data.map((person) => {
      return db.query.person.findFirst({
        where: {
          id: person.id,
          name: person.name ? { like: `%${person.name}%` } : undefined,
          licenseId: person.license_id,
          addressNumber: person.address_number,
          addressStreetName: person.address_street_name
            ? { like: `%${person.address_street_name}%` }
            : undefined,
        },
        with: {
          interview: true,
          getFitNowMember: {
            with: {
              getFitNowCheckIns: true,
            },
          },
        },
        orderBy: {
          addressNumber: "desc",
        },
      });
    })
  );
  return c.json(witnesses);
});

app.get(
  "/gym",
  zValidator(
    "query",
    z.object({
      membership_id: z.string().optional(),
      membership_status: z.string().optional(),
      check_in_date: z.coerce.number(),
      check_in_time: z.coerce.number(),
      check_out_time: z.coerce.number(),
      plate_number: z.string().optional(),
    })
  ),
  async (c) => {
    const {
      membership_id,
      membership_status,
      check_in_date,
      check_in_time,
      check_out_time,
      plate_number,
    } = c.req.valid("query");
    const gym = await db.query.getFitNowCheckIn.findMany({
      where: {
        membershipId: membership_id ? { like: `${membership_id}%` } : undefined,
        checkInDate: check_in_date,
        checkInTime: {
          lte: check_out_time,
        },
        checkOutTime: {
          gte: check_in_time,
        },
        getFitNowMember: {
          membershipStatus: membership_status
            ? { like: `%${membership_status}%` }
            : undefined,
          person: {
            driversLicense: {
              plateNumber: plate_number
                ? { like: `%${plate_number}%` }
                : undefined,
            },
          },
        },
      },
      with: {
        getFitNowMember: {
          with: {
            person: {
              with: {
                driversLicense: true,
              },
            },
          },
        },
      },
    });
    return c.json(gym);
  }
);

app.get("/solicitor", async (c) => {
  const solicitor_drivers_license = await db.query.driversLicense.findMany({
    where: {
      carMake: {
        like: "%Tesla%",
      },
      carModel: {
        like: "%Model S%",
      },
      hairColor: {
        like: "%red%",
      },
      height: {
        gte: 65,
        lte: 67,
      },
      person: {
        facebookEventCheckins: {
          eventName: {
            like: "%SQL Symphony Concert%",
          },
        },
      },
    },
    with: {
      person: {
        with: {
          interview: true,
          income: true,
          facebookEventCheckins: true,
        },
      },
    },
  });
  return c.json(solicitor_drivers_license);
});

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
