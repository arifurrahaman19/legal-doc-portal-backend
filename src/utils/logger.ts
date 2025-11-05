type LogLevel = "info" | "warn" | "error" | "debug";

interface ILog {
	level: LogLevel;
	message: string;
	timestamp: string;
	metadata?: Record<string, any>;
}

const formatLog = (entry: ILog): string => {
	const { level, message, timestamp, metadata } = entry;
	const metaString = metadata ? ` ${JSON.stringify(metadata)}` : "";
	return `[${timestamp}] [${level.toUpperCase()}]: ${message}${metaString}`;
};

const log = (level: LogLevel, message: string, metadata?: Record<string, any>): void => {
	const entry: ILog = {
		level,
		message,
		timestamp: new Date().toISOString(),
		metadata,
	};

	const formattedLog = formatLog(entry);

	switch (level) {
		case "error":
			console.error(formattedLog);
			break;
		case "warn":
			console.warn(formattedLog);
			break;
		case "debug":
			if (process.env.NODE_ENV === "development") {
				console.debug(formattedLog);
			}
			break;
		case "info":
		default:
			console.log(formattedLog);
			break;
	}
};

export const logger = {
	info: (message: string, metadata?: Record<string, any>): void => {
		log("info", message, metadata);
	},
	warn: (message: string, metadata?: Record<string, any>): void => {
		log("warn", message, metadata);
	},
	error: (message: string, metadata?: Record<string, any>): void => {
		log("error", message, metadata);
	},
	debug: (message: string, metadata?: Record<string, any>): void => {
		log("debug", message, metadata);
	},
};
