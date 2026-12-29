import multer from "multer";
import { AppError } from "shared";

export const uploadImage = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
  fileFilter(req, file, callback) {
    if (!file.mimetype.startsWith("image/")) {
      callback(new AppError(400, "Only image upload is allowed"));
      return;
    }
    callback(null, true);
  },
}).single("image"); // this is the field name
