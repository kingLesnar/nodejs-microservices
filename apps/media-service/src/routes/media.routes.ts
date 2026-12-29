import type { Request, Response, NextFunction } from "express";
import * as attachmentController from "../controllers/media.controllers";

import { Router } from "express";
import { AppError, validateBody } from "shared";
import { uploadImage } from "../middleware/upload.middleware";

const router = Router();

function handleUpload(req: Request, res: Response, next: NextFunction) {
  uploadImage(req, res, (err: unknown) => {
    if (!err) {
      return next();
    }
    if (err instanceof AppError) {
      return next(err);
    }

    if (
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      err.code === "LIMIT_FILE_SIZE"
    ) {
      return next(new AppError(400, "Image size must be 10mb or smaller"));
    }
    return next(new AppError(400, "Invalid image upload"));
  });
}

router.post(
  "/:taskId/attachment",
  handleUpload,
  attachmentController.uploadAttachment,
);

// router.post("/attachment", (req, res, next) => {
//   console.log("<<<<<<<<>>>>>>>>>>>>");
// });
export default router;
