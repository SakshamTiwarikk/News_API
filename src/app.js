import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import routes from "./routes/index.js";
import { notFound } from "./middlewares/notFound.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { apiRateLimiter } from "./middlewares/rateLimit.middleware.js";



const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));
app.use(apiRateLimiter);
app.use("/api", routes);

app.get("/health", (_, res) => {
  res.json({ status: "OK", uptime: process.uptime() });
});

app.use(notFound);
app.use(errorHandler);

export default app;
