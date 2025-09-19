import React, { useState, useEffect } from "react";
import c1 from "../assets/fabric2.jpg";
import c2 from "../assets/mat2.jpg";
import c3 from "../assets/product6.jpg";
import c4 from "../assets/mat2.jpg";

const images = [c1, c2, c3, c4];

export default function Carousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="
        relative w-full
        h-48 sm:h-64 md:h-80 lg:h-[450px] xl:h-[550px]
        mt-16
      "
      id="home"
    >
      <img
        src={images[index]}
        alt={`Slide ${index + 1}`}
        className="w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition-colors ${
              i === index ? "bg-green-600" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
