import React from "react";
import aboutImg from "../assets/akhil.jpg"; // add a good photo of your company or products

export default function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-green-700 mb-8">
          About Us
        </h2>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left: Image */}
          <div className="w-full h-64 md:h-96">
            <img
              src={aboutImg}
              alt="About Sowjanya Enterprises"
              className="w-full h-full object-cover rounded-xl shadow-md"
              loading="lazy"
            />
          </div>

          {/* Right: Text */}
          <div>
            <h3 className="text-2xl font-semibold text-green-700 mb-4">
              Who We Are
            </h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Sowjanya Enterprises is a reliable and customer-focused business
              delivering top-quality tarpaulins, covers, and related products.
              With years of hands-on experience, we specialize in providing
              durable, affordable, and customizable solutions for industries,
              businesses, and individuals alike.
            </p>

            <h3 className="text-2xl font-semibold text-green-700 mb-4">
              What We Do
            </h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Our team ensures every product meets the highest standards of
              quality. From sourcing premium materials to precision
              manufacturing, we handle each step with care. Whether you need
              industrial-grade tarpaulins, agricultural coverings, or custom
              protective solutions, we have you covered.
            </p>

            <h3 className="text-2xl font-semibold text-green-700 mb-4">
              Why Choose Us
            </h3>
            <p className="text-gray-700 leading-relaxed">
              We believe in long-term relationships built on trust and
              satisfaction. Our values include transparency, timely delivery,
              and responsive after-sales support. At Sowjanya Enterprises,
              customer happiness isn’t just a goal — it’s our promise.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
