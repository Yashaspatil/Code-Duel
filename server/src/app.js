import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.routes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_ORIGIN }));
app.use(healthRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
