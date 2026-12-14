import cors from "cors";
import express from "express";
import helmet from "helmet";
import authRouter from "./modules/auth/auth.routers";
import journalRouter from "./modules/journals/journal.routes";
import { errorHandler, notfoundHandler } from "./middleware/errorHandler";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.get("/health" ,(_req,res)=>{
    res.json({status : "ok"})
})
app.use("/auth", authRouter);
app.use("/journals", journalRouter);
app.use(notfoundHandler);
app.use(errorHandler);

export default app;