export const throwError = (
    message = "Internal Server Error",
    statusCode = 500,
) => {
    const error = new Error(message);
    error.success = false;
    error.statusCode = statusCode;
    throw error;
};