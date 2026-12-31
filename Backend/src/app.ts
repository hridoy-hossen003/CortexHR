import express,  { Application, Request, Response } from "express";
import cors from "cors"
import cookieParser from "cookie-parser";
const app : Application = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

app.use(cookieParser());

app.get("/", (req : Request , res : Response) => {
    res.send("hello world")
})

export default app;