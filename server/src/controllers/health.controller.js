import prisma from "../config/db.js";

export const healthCheck = async (req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({ status: "ok", db: "up" });
};
