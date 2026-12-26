import mongoose from "mongoose";
import { ZodError } from "zod";

const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";
    let errors = err.errors || [];

    if (err instanceof ZodError) {
        statusCode = 400;
        message = "Validation failed";

        errors = err.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message
        }));
    }

    else if (err instanceof mongoose.Error.ValidationError) {
        statusCode = 400;
        message = "Database validation failed";
    }

    else if (err.code === 11000) {
        statusCode = 409;
        message = "Duplicate value detected";
    }

    else if (err instanceof mongoose.Error.CastError) {
        statusCode = 400;
        message = "Invalid resource identifier";
    }

    res.status(statusCode).json({
        success: false,
        message,
        errors,
        ...(process.env.NODE_ENV === "development" && {
            stack: err.stack
        })
    });
};

export default errorHandler;