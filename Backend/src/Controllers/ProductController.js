import Product from "../Schema/ProductSchema.js";

export const addProduct = async (req, res) => {
  try {
    let { title, price, desc, color, images } = req.body;

    if (color?.value) {
      color.value = color.value.trim();
    }

    if (!title || !price || !desc || !color || !images?.length) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingProduct = await Product.findOne({
      title: { $regex: new RegExp(`^${title}$`, "i") },
    });

    if (existingProduct) {
      return res.status(409).json({
        message: "Product already exists",
      });
    }

    const newProduct = await Product.create({
      title,
      price,
      desc,
      color,
      images,
    });

    return res.status(201).json({
      message: "Product added",
      product: newProduct,
    });
  } catch (error) {
    console.error("Add product error:", error);
    return res.status(500).json({ message: "internal server error" });
  }
};

export const getProducts = async (req, res) => {
  const allProducts = await Product.find();

  if (!allProducts) {
    res.status(404).json({ message: "Products Not Found" });
  }

  res.status(200).json({ message: "all Product Fetched", data: allProducts });
};