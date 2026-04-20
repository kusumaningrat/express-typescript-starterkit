import express, { Request, Response } from "express";
import departmentRoutes from "../modules/department/routes";
import logger from "../utils/logger";
import loggerMiddleware from "../middleware/logger.middleware";
import errorMiddleware from "../middleware/error.middleware";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logger middleware
app.use(loggerMiddleware);

app.get("/health", (req: Request, res: Response) => {
  res.send({
    "Application Name": "HRIS System",
    Version: "v1",
    Health: true,
  });
});

// Routes
app.use("/departments", departmentRoutes);

// Error middleware
app.use(errorMiddleware);

export default app;
