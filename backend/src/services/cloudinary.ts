import { v2 as cloudinary } from "cloudinary";
import { config } from "../config";

cloudinary.config({
  cloud_name: config.cloudinary.cloudName,
  api_key: config.cloudinary.apiKey,
  api_secret: config.cloudinary.apiSecret,
  secure: true,
});

export { cloudinary };

export async function uploadImage(
  file: string,
  folder = "boiz/products"
): Promise<{ url: string; publicId: string }> {
  const result = await cloudinary.uploader.upload(file, {
    folder,
    resource_type: "image",
    transformation: [{ quality: "auto", fetch_format: "auto" }],
  });

  return { url: result.secure_url, publicId: result.public_id };
}

export async function uploadVideo(
  file: string,
  folder = "boiz/videos"
): Promise<{ url: string; publicId: string }> {
  const result = await cloudinary.uploader.upload(file, {
    folder,
    resource_type: "video",
  });

  return { url: result.secure_url, publicId: result.public_id };
}

export function getUploadSignature() {
  const timestamp = Math.round(Date.now() / 1000);
  const signature = cloudinary.utils.api_sign_request(
    { timestamp, folder: "boiz" },
    config.cloudinary.apiSecret
  );

  return {
    timestamp,
    signature,
    cloudName: config.cloudinary.cloudName,
    apiKey: config.cloudinary.apiKey,
  };
}