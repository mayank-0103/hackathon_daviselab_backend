import { asyncHandler } from "../utilities/asyncHandler.utility.js";
import mongoose from "mongoose";
import { errorHandler } from "../utilities/errorHandler.utility.js";
import jwt from "jsonwebtoken";
import path from "path";
import fs from "fs/promises";
import fsConstants from "fs";

try {
    await mongoose.connect(process.env.MONGODBURI);
    console.log("connected");
} catch (err) {
    console.error(err);
}

const fileSchema = new mongoose.Schema({
    fileName: { type: String, required: true, unique: true },
    type: { type: String, required: true },
    link: { type: String, required: true },
    userId: { type: String, required: true },
    createdAt: { type: Date, default: Date.now() },
    updatedAt: { type: Date, default: Date.now() },
});

const fileModel = mongoose.model("filelink", fileSchema);

export const fileUpload = asyncHandler(async (req, res, next) => {
    // console.log(req.file);
    // get extension and filename
    const dataFile = req.file?.originalname.split(".");
    const fileName = req.file?.filename;
    const ext = dataFile[dataFile.length - 1];

    const token = req.headers["authorization"];
    if (!token) {
        return next(new errorHandler("some no token provided", 401));
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return next(new errorHandler("Failed to authenticate token", 403));
        }
        req.userId = decoded.userId;
    });

    let fileId = null;

    // saving files to mongodb
    try {
        const dataAdded = await fileModel.create({
            fileName: fileName,
            type: ext,
            link: `${process.env.BACKEND_URL}/file/${fileName}`,
            userId: req.userId,
        });
        fileId = dataAdded._id
    } catch (err) {
        return next(new errorHandler("some error", 400));
    }
    res.status(201).json({
        success: true,
        message: "File uploaded. Please note fileId it down for downloading file as it will not be shown again",
        responseData: req.file,
        fileId: fileId
    });
});

export const getAllFilesLinks = asyncHandler(async (req, res, next) => {
    console.log("Get Files API");
    const files = await fileModel.find(
        { link: { $exists: 1 } },
        {
            userId: false,
        }
    );
    console.log(files);
    res.status(200).json({
        success: true,
        message: "Fetched all the links",
        responseData: files,
    });
});

export const downloadFile = asyncHandler(async (req, res, next) => {
    console.log("Download a single file");
    // const myId = req.verified;
    const id = req.params.id;
    // const secretKey = req.body;

    const token = req.headers["authorization"];
    if (!token) {
        return next(new errorHandler("no token provided", 401));
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return next(new errorHandler("Failed to authenticate token", 403));
        }
        req.userId = decoded.userId;
    });

    const fileExists = await fileModel.findOne({ _id: id, userId: req.userId });
    let fileName;
    if (fileExists) {
        fileName = fileExists.fileName;
    } else {
        return next(new errorHandler("File might have deleted, or invalid file id", 400));
    }

    const filePath = path.join(import.meta.dirname, "..", "uploads", fileName);

    try {
        console.log(filePath);
        fs.access(filePath, fsConstants.constants.F_OK);

        return res.download(filePath, fileName);
    } catch (error) {
        console.log(error);
        return next(new errorHandler("File might have deleted, or invalid download url", 400));
    }
});
