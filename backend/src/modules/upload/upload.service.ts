import { uploadImage, uploadVideo } from "../../services/cloudinary";

export class UploadService {
  async uploadFile(base64File: string, folder = "boiz/products") {
    return uploadImage(base64File, folder);
  }

  async uploadVideoFile(base64File: string, folder = "boiz/videos") {
    return uploadVideo(base64File, folder);
  }
}
