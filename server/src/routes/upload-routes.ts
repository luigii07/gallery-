import multer from "multer";
import { Router } from "express";
import uploadConfig from "@/config/upload";
import { uploadController } from "@/controllers/upload-controller";

const uploadRoutes = Router();

const upload = multer(uploadConfig.MULTER);

uploadRoutes.post("/", upload.single("file"), uploadController.create);

export { uploadRoutes }