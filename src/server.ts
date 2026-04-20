import { envConfig } from "./config/env";

import app from "./app/app";
import prisma from "./lib/prisma";
import logger from "./utils/logger";

const port: number = Number(envConfig.PORT) || 3000;

async function startServer() {
  try {
    await prisma.$connect();
    // Check if its reach database successfully
    await prisma.$queryRaw`SELECT 1`;
    logger.info("Database connected successfully");

    app.listen(port, () => {
      logger.info(`Server is running on port ${port}`);
    });
  } catch (err) {
    logger.error("Failed to start server", err);
    logger.error("Failed to connect to database", err);
  }
}

startServer();
