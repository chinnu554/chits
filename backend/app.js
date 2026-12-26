import express from "express";
import cors from "cors";

import userRouter from "./src/routers/user.router.js";
import requestRouter from "./src/routers/request.router.js";
import friendRouter from "./src/routers/friend.router.js";
import env from "./src/configs/env.config.js";

import errorHandler from "./src/middlewares/errorHandling.middleware.js";
import notFound from "./src/middlewares/notFound.middleware.js";

const app = express();
app.set("trust proxy", env.trustProxy);
app.use(express.json());
app.use(cors());

app.use("/api/user", userRouter);
app.use("/api/request",requestRouter);
app.use("/api/friend",friendRouter);

app.get("/",(req,res)=>{
    res.status(200).json({
        message:"Hello from server",
        success:true
    })
})

app.use(notFound);
app.use(errorHandler);

export default app;
