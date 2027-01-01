import express from "express";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import indexRoutes from './routes/index.routes.js'

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));
app.use(express.static('public'))

app.use("/api",indexRoutes)

export default app;
