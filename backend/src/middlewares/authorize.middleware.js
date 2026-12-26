import { throwError } from "../utils/throwError.util.js";

export const requireAdmin = (req, res, next) => {
    if (!req.user?.isAdmin) {
        throwError("Forbidden: admin access required", 403);
    }
    next();
};
