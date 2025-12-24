import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../../api/productApi";

function OurProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getProducts();
        setProducts(res.data);
      } catch (error) {
        console.error("Fetch Products Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <p className="p-6">Loading...</p>;
  }

  return (
    <div className="w-full px-4 md:px-16 py-6">
      <div className="flex justify-end mb-4">
        <button
          className="bg-[#E55329] text-white px-4 py-2 rounded-xl cursor-pointer"
          onClick={() => navigate("/admin/addProduct")}
        >
          + Add Product
        </button>
      </div>

      <div className="overflow-x-auto border rounded-xl">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left border">Sl No.</th>
              <th className="p-3 text-left border">Image</th>
              <th className="p-3 text-left border">Product Name</th>
              <th className="p-3 text-left border">Price</th>
              <th className="p-3 text-left border">Description</th>
              <th className="p-3 text-left border">Colour</th>
              <th className="p-3 text-left border">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((item, index) => (
              <tr key={item._id} className="hover:bg-gray-50">
                <td className="p-3 border">{index + 1}</td>

                <td className="p-3 border">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-16 h-20 object-cover rounded-md"
                  />
                </td>

                <td className="p-3 border font-medium">{item.title}</td>

                <td className="p-3 border">₹{item.price}</td>

                <td className="p-3 border text-sm text-gray-600">
                  {item.desc}
                </td>

                <td className="p-3 border text-sm text-gray-600">
                  {item.color.name}
                </td>

                <td className="p-3 border">
                  <button className="text-red-600 hover:underline cursor-pointer">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OurProducts;
