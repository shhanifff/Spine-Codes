import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { getProducts } from "../api/productApi";

function RelatedItems() {
   const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      const fetchProducts = async () => {
        try {
          const res = await getProducts();
          setProducts(res.data); 
        } catch (error) {
          console.error("New Arrivals Error:", error);
        } finally {
          setLoading(false);
        }
      };
  
      fetchProducts();
    }, []);
  
    if (loading) {
      return <p className="text-center py-10">Loading...</p>;
    }
  

  return (
    <section className="py-10">
      
      <div className="flex justify-center mb-8">
        <button className="text-[#E55329] bg-[#F8EDE7] px-4 py-2 text-lg rounded-lg">
          Related Items
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default RelatedItems;
