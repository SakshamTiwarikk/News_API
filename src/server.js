import app from "./app.js";
import { env } from "./config/env.js";
import { createInteractionsTable } from "./models/interaction.model.js";
import { testPostgresConnection } from "./config/postgres.js";
import { initVectorCollection } from "./services/vector.service.js";
import historyRoutes from "./routes/history.routes.js";

const startServer = async () => {
  await testPostgresConnection();
  await createInteractionsTable();
  await initVectorCollection();

  // ✅ History routes
  app.use("/api/history", historyRoutes);

  app.listen(env.port, () => {
    console.log(`🚀 Server running on port ${env.port}`);
  });
};

startServer();
