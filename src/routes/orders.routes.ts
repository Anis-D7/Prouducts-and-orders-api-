import { Router,Request,Response,NextFunction } from "express";
import { validate } from "../middleware/validate";
import { orderSchema,Order } from "../schemas/order.schema";
import { AppError } from "../middleware/errorHandler";
import { products } from './products.route';
const router = Router();
const orders: (Order & { id: number })[] = [];
let nextId = 1; 
//Get /orders
router.get('/', (req:Request,res:Response ,next:NextFunction)=>{
res.status(200).json(orders);
});
//post/order
router.post('/', validate(orderSchema),(req:Request,res:Response ,next:NextFunction)=>{
    const productExist = products.some(p => p.id === Number(req.body.productId));
if(!productExist){
    return next(new AppError("Refreshed product dosnt exist",404));
}
const newOrder = {id:nextId++,...req.body};
orders.push(newOrder);
res.status(201).json(newOrder);
});
export default router;  

