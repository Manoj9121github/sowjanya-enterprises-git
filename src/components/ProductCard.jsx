import React, { useState } from "react";
import ProductModal from "./ProductModal";
import p1 from "../assets/product1.jpg";
import p2 from "../assets/product2.jpg";
import p3 from "../assets/net.jpg";
import p4 from "../assets/fabric.jpg";
import p5 from "../assets/product5.jpg";
import p6 from "../assets/product6.jpg";

const products = [
  {
    id: 1,
    name: "Product 1",
    image: p1,
    description: "Short description of product 1",
  },
  {
    id: 2,
    name: "Product 2",
    image: p2,
    description: "Short description of product 2",
  },
  {
    id: 3,
    name: "Product 3",
    image: p3,
    description: "Short description of product 3",
  },
  {
    id: 4,
    name: "Product 4",
    image: p4,
    description: "Short description of product 4",
  },
  {
    id: 5,
    name: "Product 5",
    image: p5,
    description: "Short description of product 5",
  },
  {
    id: 6,
    name: "Product 6",
    image: p6,
    description: "Short description of product 6",
  },
];

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section className="py-12 bg-gray-50" id="products">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
          Our Products
        </h2>

        {/* Grid of products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition duration-300 flex flex-col"
            >
              {/* Product Image */}
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-48 object-cover cursor-pointer"
                loading="lazy"
                onClick={() => setSelectedProduct(p)}
              />

              {/* Product Info */}
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold mb-2">{p.name}</h3>
                <p className="text-gray-600 text-sm mb-4 flex-grow">
                  {p.description}
                </p>

                {/* View Details Button */}
                <button
                  onClick={() => setSelectedProduct(p)}
                  className="w-25 bg-blue-500 text-white text-sm px-4 py-2 rounded-md font-medium hover:bg-blue-500 transition"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
