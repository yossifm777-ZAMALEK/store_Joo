import express from 'express';
import { register, login, AllUsers, deleteUser, updateUser } from "../controllers/user.controller.js";
import { check_email } from '../middlewares/check_email.js';
import { auth, isAdmin } from '../middlewares/role_check.js';

export const userRoutes = express.Router();

userRoutes.post('/register', check_email, register);
userRoutes.post('/login', login);

userRoutes.get('/users', auth, isAdmin, AllUsers);
userRoutes.put('/update/:id', auth, updateUser);
userRoutes.delete('/delete/:id', auth, deleteUser);


import express from "express";
import { createProduct, getAllProducts, getProductById, deleteProduct, updateProduct } from "../controllers/product.controller.js";
import { auth, isAdmin } from "../middlewares/role_check.js";

export const ProductRouter = express.Router();

ProductRouter.post('/products', auth, isAdmin, createProduct);
ProductRouter.get('/products', getAllProducts);
ProductRouter.get('/products/:id', getProductById);
ProductRouter.put('/products/:id', auth, isAdmin, updateProduct);
ProductRouter.delete('/products/:id', auth, isAdmin, deleteProduct);
