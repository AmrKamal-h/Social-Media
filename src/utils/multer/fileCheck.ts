import { NextFunction, Request, Response } from "express"
import { unlink } from "node:fs/promises"
import { imageMimeTypes, StorageTypeEnum } from "./uploadFile.js"
import { fileTypeFromBuffer, fileTypeFromFile } from "file-type"
import { BadRequestException } from "../errorHandling/error.class.js"

export const fileCheck = (storageType = StorageTypeEnum.HARD) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const file = req.file as Express.Multer.File | undefined

        if (!file) {
            return next(new BadRequestException("file is required"))
        }

        const removeFile = async () => {
            if (storageType != StorageTypeEnum.MEMORY && file.path) {
                await unlink(file.path).catch(() => { })
            }
        }

        const data = await (
            storageType == StorageTypeEnum.MEMORY
                ? fileTypeFromBuffer(file.buffer)
                : fileTypeFromFile(file.path)
        ).catch(() => undefined)

        if (!data || !imageMimeTypes.includes(data.mime)) {
            await removeFile()
            return next(new BadRequestException("file type not Included"))
        }

        next()
    }
}