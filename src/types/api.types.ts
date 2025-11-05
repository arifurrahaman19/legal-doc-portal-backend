export interface ApiResponse<T = unknown> {
	success: boolean;
	message?: string;
	status?: number;
	data?: T;
	error?: {
		code?: string;
		message: string;
		details?: unknown;
	};
}

export interface PaginatedResponse<T> {
	success: boolean;
	data: T[];
	pagination: {
		page: number;
		limit: number;
		total: number;
		totalPages: number;
	};
}

export interface ErrorResponse {
	statusCode: number;
	message: string;
	code?: string;
	details?: unknown;
}
