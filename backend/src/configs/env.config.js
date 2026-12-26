import dotenv from "dotenv";

dotenv.config();

const parseTrustProxy = (value) => {
    if (!value?.trim()) return false;

    const normalized = value.trim().toLowerCase();
    if (normalized === "true") return true;
    if (normalized === "false") return false;
    if (/^\d+$/.test(normalized)) return Number(normalized);

    return value.split(",").map((address) => address.trim()).filter(Boolean);
};

const env = {
    mongoUrl : process.env.MONGO_URL,
    port : process.env.PORT,
    secretKey : process.env.JWT_SECRET_KEY,
    expiresIn : process.env.JWT_EXPIRES_IN,
    saltNumber : process.env.SALT_NUMBER,
    trustProxy : parseTrustProxy(process.env.TRUST_PROXY)
}

export default env;
