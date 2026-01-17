import { albumController } from "@/controllers/album-controller";
import { Router } from "express";

const albumRoutes = Router();

albumRoutes.post("/", albumController.create);
albumRoutes.get("/", albumController.index);
albumRoutes.get("/:albumId", albumController.show);
albumRoutes.delete("/:albumId", albumController.delete);
albumRoutes.post("/:albumId/photos", albumController.addPhotoOnAlbum);
albumRoutes.delete("/:albumId/photos", albumController.removePhotoOnAlbum);

export { albumRoutes }