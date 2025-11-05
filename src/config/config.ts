import dotenv from "dotenv";
import { cleanEnv, host, port } from "envalid";

interface EnvVars {
	PORT: number;
	HOST: string;
}

dotenv.config();
export const env: EnvVars = cleanEnv(process.env, {
	PORT: port({ devDefault: 3000 }),
	HOST: host({ devDefault: "localhost" }),
} as const);
