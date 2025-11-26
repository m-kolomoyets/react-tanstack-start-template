export type ErrorResponse = {
    statusCode: number;
    message: string | string[];
    error?: string;
};

export type BaseErrorResponse<TBody = unknown> = ErrorResponse & TBody;
