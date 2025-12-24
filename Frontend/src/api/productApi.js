import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5050/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getProducts = async () => {
  try {
    const response = await API.get("/getProducts");
    return response.data;
  } catch (error) {
    console.error("Fetch Products Error:", error);
    throw error;
  }
};

export const addProduct = async (productData) => {
  try {
    const response = await API.post("/addProduct", productData);

    await getProducts();

    return response.data;
  } catch (error) {
    console.error("Add Product Error:", error);
    throw error;
  }
};

