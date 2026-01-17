import { AppError } from "@/utils/app-error";
import uploadConfig from "@/config/upload";
import path from "node:path";
import fs from "node:fs";

class DiskStorage {
  async saveFile(filename: string) {
    const tmpPath = path.resolve(uploadConfig.TMP_FOLDER, filename);
    const destPath = path.resolve(uploadConfig.UPLOADS_FOLDER, filename);
  
    try {
      await fs.promises.access(tmpPath);
    } catch (error) {
      console.log(error);
      throw new AppError(`Arquivo não encontrado ${tmpPath}`);
    }

    await fs.promises.mkdir(uploadConfig.UPLOADS_FOLDER, { recursive: true });
    await fs.promises.rename(tmpPath, destPath);

    return filename;
  }

  async deleteFile(filename: string, type: "tmp" | "upload") {
    const pathFolder = type === "tmp" ? uploadConfig.TMP_FOLDER : uploadConfig.UPLOADS_FOLDER;
    const fullFilePath = path.resolve(pathFolder, filename);

    try {
      await fs.promises.stat(fullFilePath);
    } catch (error) {
      return;
    }

    await fs.promises.unlink(fullFilePath);
  }
}

export const diskStorage = new DiskStorage();