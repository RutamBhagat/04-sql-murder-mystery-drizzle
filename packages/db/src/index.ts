import { env } from "@04-sql-murder-mystery-drizzle/env/server";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { relations } from "./relations";

const client = createClient({
  url: env.DATABASE_URL,
});

export const db = drizzle({ client, relations });
