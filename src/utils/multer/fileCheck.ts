import { NextFunction, Request, Response } from "express"
import { imageMimeTypes, StorageTypeEnum } from "./uploadFile.js"
import { fileTypeFromBuffer, fileTypeFromFile } from "file-type"
import { BadRequestException } from "../errorHandling/error.class.js"



export const fileCheck = ( storageType = StorageTypeEnum.HARD)=>{
    return async (req:Request,res:Response,next:NextFunction)=>{
        const file = req.file as Express.Multer.File
        let data
        if(storageType == StorageTypeEnum.MEMORY){
             data = await fileTypeFromBuffer(file.buffer)
            }
            data = await fileTypeFromFile(file.path)
        if (!data) {
            throw new BadRequestException("file type not Included")
        }
        const mimetype = data.mime
        if (!imageMimeTypes.includes(mimetype)) {
            throw new BadRequestException("file type not Included");
        }
        next()
    }
}