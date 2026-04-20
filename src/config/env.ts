import dotenv from "dotenv";

const env: string = process.env.NODE_ENV || "development";

dotenv.config({
  path: `.env.${env}`,
});

export const envConfig = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: process.env.PORT || 3000,
  DATABASE_URL: process.env.DATABASE_URL!,
};
