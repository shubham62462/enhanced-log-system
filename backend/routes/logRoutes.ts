import { Router } from "express";
import { LogRepository } from "../repositories/LogRepository";
import { LogService } from "../services/LogService";
import { LogController } from "../controllers/LogController";

const repo = new LogRepository();
const service = new LogService(repo);
const controller = new LogController(service);

export const logRoutes = Router();

logRoutes.post("/", controller.addLog);
logRoutes.get("/", controller.getLogs);
