import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../lib/AppError";
import {logger} from "../lib/logger";
import { METHODS } from "node:http";

export function notfoundHandler(_req :Request,res:Response){
    res.status(404).json({error : "Route not found"});
}

export function errorHandler(
    err:unknown,
    req:Request,
    res:Response,
    next:NextFunction
){
    if(err instanceof AppError){
        res.status(err.statusCode).json({error:err.message});
    }
    if(err instanceof ZodError){
        res.status(400).json({
            error:"Validation failed",
            detail: err.issues.map((issue)=>({
            field: issue.path.map(String).join("."),
            message:issue.message,
            code: issue.code
            })),
        }); 
    }
    if( err instanceof SyntaxError && "body" in err){
        return res.status(400).json({error: "invalid json body"})
    }
    logger.error({
        err, method: req.method , path: req.path},"unhandled error");
        return res.status(500).json({error:"internal server error"})
}

