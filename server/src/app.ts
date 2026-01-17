import { errorHandling } from "./middlewares/error-handling";
import { routes } from "./routes";
import express from "express";
import cors from "cors";
import uploadConfig from "@/config/upload";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);

app.use("/api/uploads", express.static(uploadConfig.UPLOADS_FOLDER));

app.use(errorHandling);

export { app }