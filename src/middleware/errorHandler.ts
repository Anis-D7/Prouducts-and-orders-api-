import { Request,Response,NextFunction } from "express";
export class AppError extends Error{
status:number;
constructor(message:string , status:number){
    super(message);
    this.status = status;   
}

} 
export function errorHandler(err:AppError,_req : Request , res :Response , next :NextFunction){
    const status = err.status||500;
    res.status(status).json({error:err.message});   

}
