import express, { Application } from "express";
import bodyParser from "body-parser";
import cors from "cors";
import routes from "@/routes";
import { errorHandler, responseHandler } from "@/middlewares/response";
import { requestLogger } from "@/middlewares/request";
import { setupSwagger } from "./utils/swagger";
import path from "path";
import { rootDir } from "./config";

// Creation serveur
const app: Application = express();

// Configuration serveur
app.use(bodyParser.json());
app.use(
  cors({
    origin: [process.env.FRONT_END as string, "http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  }),
);
app.use(requestLogger);
app.use(responseHandler);

// Routes
app.use("/files", express.static(path.join(rootDir, "files")));
app.use("/api", routes);

setupSwagger(app);
// Middleware de gestion des erreurs
app.use(errorHandler);

export default app;
