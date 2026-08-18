import { Router, Request, Response,NextFunction, } from "express";
import { validate } from "../middleware/validate";
import { productSchema, Product } from "../schemas/product.schema";
import { AppError } from "../middleware/errorHandler";
const router = Router();
 export const products: (Product & { id: number })[] = [];
let nextId = 1;

router.get("/", (req: Request, res: Response) => {
    
  res.status(200).json(products);
});
router.post("/", validate(productSchema), (req: Request, res: Response) => {
  const newProduct = { id: nextId++, ...req.body };
  products.push(newProduct);
  res.status(201).json(newProduct);
});
export default router;
 //router.get('/:id',(req:Request,res:Response,next:NextFunction)=>{
 //const id = Number(req.params.id);
  //const product = products.find(p => p.id === id);
 //if(!product){
   //  return next(new AppError('Product not found', 404));
 //}
 //res.json(product)
 //}) 

