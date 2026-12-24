import multer from "multer";

const storage = multer.diskStorage({
  destination: (req: any, file: Express.Multer.File, cb) => {
    const userFolderPath = req.userFolderPath as string;
    cb(null, userFolderPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "." + file.originalname.split(".").pop());
  },
});

export const UploadWithMulter = multer({ storage });
