import app from "./app";
import { LogRepository } from "./repositories/LogRepository";
import { LogEntry } from "./models/LogEntry";

const PORT = process.env.PORT || 3001;

async function startServer() {
  const repo = new LogRepository();

  const sampleLogs: LogEntry[] = [
    {
      level: "info",
      message: "Server started",
      resourceId: "server-1234",
      timestamp: new Date().toISOString(),
      traceId: "abc",
      spanId: "123",
      commit: "xyz",
      metadata: { version: "1.0.0" },
    },
  ];

  await repo.initialize(sampleLogs);

  const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });

  const gracefulShutdown = () => {
    console.log("Shutting down...");
    server.close(() => process.exit(0));
  };

  process.on("SIGINT", gracefulShutdown);
  process.on("SIGTERM", gracefulShutdown);
}

startServer();
