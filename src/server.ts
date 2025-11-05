import "module-alias/register";
import { addAliases } from "module-alias";
import path from "path";
import dotenv from "dotenv";

// Module aliases setup
addAliases({
	"@": path.join(__dirname),
});

import { env } from "@/config/config";
import { logger } from "@/utils/logger";
import { createApp } from "./app";

dotenv.config();
const app = createApp();

const server = app.listen(env.PORT, async () => {
	const { HOST, PORT } = env;
	try {
		logger.info(`Server running at http://${HOST}:${PORT}`, {
			timestamp: new Date().toISOString(),
		});
	} catch (error) {
		logger.error("Failed to start server", { error });
		process.exit(1);
	}
});

// Handle server errors
server.on("error", (error: Error) => {
	logger.error("Server error occurred", { error });
	process.exit(1);
});

// Graceful shutdown handler
const gracefulShutdown = async (signal: string) => {
	logger.info(`${signal} received, starting graceful shutdown`);

	try {
		server.close(() => {
			logger.info("HTTP server closed");
		});
		logger.info("Graceful shutdown completed");
		process.exit(0);
	} catch (error) {
		logger.error("Error during shutdown", { error });
		process.exit(1);
	}
};

// Handle different termination signals
process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

process.on("uncaughtException", (error) => {
	logger.error("Uncaught exception", { error });
	gracefulShutdown("uncaughtException");
});

process.on("unhandledRejection", (reason) => {
	logger.error("Unhandled rejection", { reason });
	gracefulShutdown("unhandledRejection");
});

export { app, server };
