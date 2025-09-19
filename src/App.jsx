import React from "react";
import Navbar from "./components/Navbar";
import Carousel from "./components/Carousel";
import Products from "./components/ProductCard";
import Footer from "./components/Footer";
import About from "./pages/About";

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Carousel />
      <About />

      <Products />

      <Footer />
    </div>
  );
}
