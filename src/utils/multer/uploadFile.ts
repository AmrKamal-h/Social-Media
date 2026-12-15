import multer, { diskStorage, memoryStorage } from "multer"
import fs from "fs/promises"
import { fileTypeFromFile } from "file-type";
import { BadRequestException } from "../errorHandling/error.class.js";
export enum StorageTypeEnum {
    HARD,
    MEMORY
}

export const imageMimeTypes = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'image/svg+xml',
  'image/avif',
  'image/bmp',
  'image/tiff',
  'image/x-icon',
  'image/vnd.microsoft.icon',
  'image/heic',
  'image/heif'
];


export const uploadFile = ({ dest = "/general", storageType = StorageTypeEnum.HARD }: {
    dest?: string,
    
    storageType?: StorageTypeEnum
}) => {
    let storage
    if (storageType == StorageTypeEnum.HARD) {
        storage = diskStorage({
            destination: async (req, file, cb) => {
                const userId = req.user?._id || ""
                const folderName = `./uploads/${dest}/${userId}`
                try {
                    await fs.access(folderName)
                } catch (error) {
                    await fs.mkdir(folderName, {
                        recursive: true
                    })
                }
                cb(null, folderName)
            },
            filename: (req, file, cb) => {
                const username = req.user?.userName || ""
                const filename = username + "_" + Date.now() + "_" + file.originalname
                cb(null, filename)
            }
        })
    } else {

        storage = memoryStorage()
    }







    return multer({
        storage
    })



}