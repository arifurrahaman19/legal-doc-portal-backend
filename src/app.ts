import api from "@/routes";
import { logger } from "@/utils/logger";
import cors from "cors";
import express from "express";
import morgan from "morgan";
import { whitelistedDomains } from "./config/listedDomain";

function createApp() {
	const app = express();
	app.set("trust proxy", true);
	app.use(express.json());
	app.use(express.urlencoded({ extended: true }));
	app.use(
		cors({
			origin: (origin, callback) => {
				if (!origin || whitelistedDomains.some((o) => (typeof o === "string" ? o === origin : o.test(origin)))) {
					callback(null, true);
				} else {
					callback(new Error("Not allowed by CORS"));
				}
			},
			credentials: true,
		})
	);
	app.use(morgan("dev"));

	// API routes
	app.use("/", api);

	// Error handling middleware
	app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
		const statusCode = err.statusCode || err.status || 500;
		const message = err.message || "Something went wrong";
		const code = err.code || "INTERNAL_ERROR";

		// Error logging
		logger.error(`${req.method} ${req.path} - ${message}`, {
			statusCode,
			code,
			...(process.env.NODE_ENV === "development" && { stack: err.stack }),
		});

		const response = {
			success: false,
			message,
			error: {
				code,
				message,
				...(process.env.NODE_ENV === "development" && { stack: err.stack }),
			},
		};
		res.status(statusCode).json(response);
	});
	return app;
}

export { createApp };
