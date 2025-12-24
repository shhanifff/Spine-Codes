import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import DetailsPage from "./Pages/DetailsPage";
import Footer from "./Components/Footer";
import BookindPage from "./Pages/BookindPage";
import Thankyou from "./Pages/Thankyou";
import OurProducts from "./Pages/admin/OurProducts";
import AddProduct from "./Pages/Admin/AddProduct";

function App() {
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<DetailsPage />} />
        <Route path="/booking/:id" element={<BookindPage />} />
        <Route path="/thankyou" element={<Thankyou />} />
        <Route path="/admin/OurProducts" element={<OurProducts />} />
        <Route path="/admin/addProduct" element={<AddProduct />} />
      </Routes>

      {!isAdminRoute && <Footer />}
    </>
  );
}

export default App;
