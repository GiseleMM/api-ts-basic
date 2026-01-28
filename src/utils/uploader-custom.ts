import multer from "multer";

import path from "node:path";
import fs from "fs";

// const uploadsDir=path.join(__dirname,"..","uploads");
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const suffix = Date.now();

    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${suffix}${ext}`);
  },
});
function imageFileFilter(
  _req: any,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback,
) {
  if (/^image\//.test(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only image uploads are allowed"));
  }
}
export const upload=multer({
    storage,
    fileFilter:imageFileFilter,
    limits:{fileSize:2*1024*1024},
});
export default upload;
