import { photoController } from "@/controllers/photo-controller";
import { Router } from "express";

const photoRoutes = Router();

photoRoutes.post("/", photoController.create);
photoRoutes.get("/", photoController.index);
photoRoutes.get("/:id", photoController.show);
photoRoutes.delete("/:id", photoController.delete);

export { photoRoutes }