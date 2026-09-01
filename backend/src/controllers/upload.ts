import { Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth";
import { isAdmin } from "../services/auth";
import { getUploadSignature, uploadImage } from "../services/cloudinary";

export const getUploadSignatureController = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const admin = await isAdmin(req.userId);
    if (!admin) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const signature = getUploadSignature();
    res.json(signature);
  } catch (error) {
    console.error("Get upload signature error:", error);
    res.status(500).json({ error: "Cloudinary not configured" });
  }
};

export const uploadImageController = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const admin = await isAdmin(req.userId);
    if (!admin) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const { url, folder } = req.body;

    if (!url) {
      return res.status(400).json({ error: "URL required" });
    }

    const result = await uploadImage(url, folder);
    res.json(result);
  } catch (error) {
    console.error("Upload image error:", error);
    res.status(500).json({ error: "Failed to upload image" });
  }
};