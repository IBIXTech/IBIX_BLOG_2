import "./App.css";
import Contact from "./components/Contact/contact";
import Header from "./components/Header/header";
import Home from "./components/Home/home";
import NotFound from "./components/NotFound/notFound";
import ProductDetails from "./components/ProductDetails/productDetails";
import Products from "./components/Products/products";

import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
