import { Router } from "express";
import validateOrderCreate from "../middlewares/orderCreate.middleware";
import checkLogin from "../middlewares/checkLogin.middleware";
import { createOrder } from "../controllers/order.controller";

const ordersRouter = Router();

ordersRouter.post("/", checkLogin, validateOrderCreate, createOrder);


export default ordersRouter;
