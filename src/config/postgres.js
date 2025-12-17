import pkg from "pg";
import { env } from "./env.js";

const { Pool } = pkg;

export const pgPool = new Pool({
  host: env.postgres.host,
  port: env.postgres.port,
  database: env.postgres.db,
  user: env.postgres.user,
  password: env.postgres.password
});

export const testPostgresConnection = async (
  retries = 5,
  delayMs = 3000
) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await pgPool.query("SELECT 1");
      console.log("🐘 PostgreSQL connection verified");
      return;
    } catch (err) {
      console.log(
        `⏳ PostgreSQL not ready (attempt ${attempt}/${retries})`
      );

      if (attempt === retries) {
        console.error("❌ PostgreSQL connection failed permanently");
        throw err;
      }

      await new Promise((res) => setTimeout(res, delayMs));
    }
  }
};
