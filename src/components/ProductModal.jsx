import React from "react";

export default function ProductModal({ product, onClose }) {
  if (!product) return null;

  const WHATSAPP_NUMBER = "9966887762"; // change to your number
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I'm interested in ${product.name}`;

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 transition-opacity duration-300"
    >
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full relative animate-fadeIn">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
        >
          ✕
        </button>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 sm:h-72 object-cover rounded-t-xl"
        />

        {/* Content */}
        <div className="p-6">
          <h2 className="text-2xl font-bold text-green-700">{product.name}</h2>
          <p className="mt-3 text-gray-700">{product.description}</p>

          {/* WhatsApp Button */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
          >
            Contact on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
