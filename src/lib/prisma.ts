const { PrismaPg } = require("@prisma/adapter-pg");
import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { envConfig } from "../config/env";

const pool = new Pool({
  connectionString: envConfig.DATABASE_URL,
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

export default prisma;
