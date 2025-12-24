import express from "express";
import { addProduct, getProducts } from "../Controllers/ProductController.js";

const router = express.Router();

router.post("/addProduct", addProduct);
router.get("/getProducts", getProducts);

export default router;
