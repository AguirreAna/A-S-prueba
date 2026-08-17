import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const baseUploadDir = path.resolve(__dirname, "../../../uploads");

// Asegurar existencia de subdirectorios
const ensureDirs = () => {
  const dirs = ["photos", "cvs", "chat", "audio"];
  dirs.forEach(d => {
    const dirPath = path.join(baseUploadDir, d);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  });
};
ensureDirs();

// Storage dinámico según el tipo de archivo
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let subfolder = "chat";
    if (file.fieldname === "foto" || file.fieldname === "avatar") {
      subfolder = "photos";
    } else if (file.fieldname === "cv") {
      subfolder = "cvs";
    } else if (file.fieldname === "audio") {
      subfolder = "audio";
    }
    const targetDir = path.join(baseUploadDir, subfolder);
    cb(null, targetDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  }
});

// Filtro de tipos permitidos
const fileFilter = (req, file, cb) => {
  const allowedExtensions = [
    // Imágenes
    ".jpg", ".jpeg", ".png", ".gif", ".webp",
    // Audios
    ".mp3", ".wav", ".ogg", ".webm", ".m4a",
    // Documentos
    ".pdf", ".doc", ".docx"
  ];
  const ext = path.extname(file.originalname).toLowerCase();

  if (allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error(`Tipo de archivo no permitido (${ext}). Se aceptan imágenes, audios y documentos PDF/DOC.`));
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 15 * 1024 * 1024 // 15MB límite
  }
});

export default upload;
