import { Request, Response } from "express";
import { UploadService } from "./upload.service";

const service = new UploadService();

export class UploadController {
  static async upload(req: Request, res: Response) {
    try {
      const { image, folder, type } = req.body;
      if (!image) return res.status(400).json({ error: "Image/Media string is required" });
      const result = type === "video"
        ? await service.uploadVideoFile(image, folder)
        : await service.uploadFile(image, folder);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to upload file" });
    }
  }
}
