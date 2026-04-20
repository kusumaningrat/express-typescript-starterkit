import { createLogger, format, transports } from "winston";
import { envConfig } from "../config/env";

const { combine, timestamp, printf, errors, colorize, json } = format;

const isProd = envConfig.NODE_ENV === "prod";

// pretty log for dev
const consoleFormat = printf(
  ({ level, message, timestamp, method, url, status, duration, stack }) => {
    if (stack) {
      return `${timestamp} [${level}]: ${stack}`;
    }

    if (message === "HTTP Request") {
      return `${timestamp} [${level}]: ${method} ${url} ${status} ${duration}`;
    }

    return `${timestamp} [${level}]: ${message}`;
  },
);

const logger = createLogger({
  level: "info",
  format: combine(timestamp(), errors({ stack: true })),
  transports: [
    new transports.Console({
      format: isProd ? json() : combine(colorize(), consoleFormat),
    }),
  ],
});

export default logger;
