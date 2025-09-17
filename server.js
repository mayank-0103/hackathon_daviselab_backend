// File Upload & Management Portal
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cookieParser from "cookie-parser";
import { connectDB } from "./db/connection.db.js";
connectDB();

const PORT = process.env.PORT;

const app = express();
app.use(express.json());
app.use(cookieParser());

//* routes
import fileRoute from "./routes/file.route.js"
import { errorMiddleware } from "./middlewares/error.middleware.js";
app.use(fileRoute);

app.use(errorMiddleware);

app.listen(PORT, () => {
    console.log(`Server is listening at port ${PORT}`);
});