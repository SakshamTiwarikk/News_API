import Redis from "ioredis";
import { env } from "./env.js";

export const redisClient = new Redis({
  host: env.redis.host,
  port: env.redis.port
});

redisClient.on("connect", () => {
  console.log("🧠 Redis connected");
});

redisClient.on("error", (err) => {
  console.error("❌ Redis error", err);
});
