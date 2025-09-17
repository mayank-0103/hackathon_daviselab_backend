import fs from "fs";
import express from "express";
import multer from "multer";
import { downloadFile, fileUpload, getAllFilesLinks } from "../controllers/file.controller.js";

const router = express.Router();

const folderName = "./uploads";
fs.mkdir(folderName, (err) => {
    if (err) {
        console.error("Failed to create folder:", err);
    } else {
        console.log("Folder created successfully!");
    }
});

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        // Date is added to saved file name so as to accept multiple file names with same names
        cb(null, `${Date.now()}_${file.originalname}`);
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 512 * 1024 * 1024 },
});

router.post("/upload", upload.single("file"), fileUpload);
router.get("/files", getAllFilesLinks);
router.get("/file/:id", downloadFile);
// router.post("/config/storage", configureStorage);

export default router;
