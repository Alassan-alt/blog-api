import { config } from "dotenv";
import express, { type Request, type Response } from "express";
import morgan from "morgan";

config();

const app = express();
app.use(morgan("dev"));


app.get("/", (req: Request, res: Response) => {
	res.send("Hello, World!");
});
console.log(process.env.TOKEN);

export default app;
