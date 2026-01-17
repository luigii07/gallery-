import { Router } from "express";
import { albumRoutes } from "./album-routes";
import { photoRoutes } from "./photo-routes";
import { uploadRoutes } from "./upload-routes";

const routes = Router();

routes.use("/albums", albumRoutes);
routes.use("/photos", photoRoutes);
routes.use("/uploads", uploadRoutes);

export { routes }