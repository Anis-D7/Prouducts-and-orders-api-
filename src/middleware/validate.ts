import { Request, Response,NextFunction } from "express";
import { error } from "node:console";
import { success, ZodType } from "zod";
export function validate(shcema:ZodType){
    return (req:Request, res:Response, next:NextFunction)=>{
        const result = shcema.safeParse(req.body);
        if(!result.success){
            return res.status(400).json({errors :result.error.issues});
        }
        result.data = req.body ;   
        next() ;

    };  
}
//app.post('/products', validate(productSchema), `createProduct`) 
//app.post('/orders', validate(ordertSchema), `createOrder`) 

