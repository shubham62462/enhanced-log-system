import { promises as fs } from "fs";
import path from "path";
import { LogEntry } from "../models/LogEntry";

export class LogRepository {
  private readonly logFilePath: string;

  constructor(filename: string = "logs.json") {
    this.logFilePath = path.join(__dirname, "../data", filename);
  }

  async initialize(initialData: LogEntry[]): Promise<void> {
    try {
      await fs.access(this.logFilePath);
      console.log("Logs file already exists");
    } catch {
      console.log("Creating logs file with sample data...");
      await this.writeAll(initialData);
    }
  }

  async getAll(): Promise<LogEntry[]> {
    try {
      const data = await fs.readFile(this.logFilePath, "utf8");
      return JSON.parse(data) ?? [];
    } catch (error) {
      console.error("Error reading logs:", (error as Error).message);
      return [];
    }
  }

  async writeAll(logs: LogEntry[]): Promise<void> {
    const tempFile = this.logFilePath + ".tmp";
    await fs.writeFile(tempFile, JSON.stringify(logs, null, 2));
    await fs.rename(tempFile, this.logFilePath);
  }

  async add(log: LogEntry): Promise<void> {
    const logs = await this.getAll();
    logs.push(log);
    await this.writeAll(logs);
  }
}
