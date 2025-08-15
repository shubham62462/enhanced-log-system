import { Request, Response } from "express";
import { LogService } from "../services/LogService";
import { LogQuery } from "../models/LogQuery";

export class LogController {
  constructor(private service: LogService) {}

  // GET /logs
  getLogs = async (
    req: Request<unknown, unknown, unknown, LogQuery>,
    res: Response
  ) => {
    try {
      const logs = await this.service.queryLogs(req.query);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };

  // POST /logs
  addLog = async (req: Request, res: Response) => {
    try {
      const logEntry = req.body;

      if (!logEntry || typeof logEntry !== "object") {
        return res.status(400).json({
          error: "Invalid request body. Expected JSON object."
        });
      }

      const savedLog = await this.service.addLog(logEntry);

      res.status(201).json(savedLog);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };
}
