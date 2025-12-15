import "dotenv/config";
import pkg from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
//PrismaPg = PostgreSQL adapter for Prisma v7
const { PrismaClient } = pkg;

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
//This is used at runtime when your Express server is running.
const prisma = new PrismaClient({ adapter });

export default prisma;
