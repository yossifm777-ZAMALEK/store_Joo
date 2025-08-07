import express from "express";
import { addToCart, getCartItems, removeCartItem } from "./cart_controller.js";
import { auth } from "../../utilities/middlewares/role_check.js";

export const cartRouter = express.Router();

cartRouter.post("/cart", auth, addToCart);
cartRouter.get("/cart", auth, getCartItems);
cartRouter.delete("/cart/:productId", auth, removeCartItem);
