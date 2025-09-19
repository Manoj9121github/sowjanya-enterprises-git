import React from "react";

export default function Footer() {
  return (
    <footer className="bg-green-700 text-white py-8" id="contact">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-xl font-bold">Sowjanya Enterprises</h3>
        <p className="mt-2">5-15-1, NCS Road, Opp NVR Gas, Vizianagarm, Ap, India</p>
        <div className="flex justify-center space-x-4 mt-4">
          <a href="#" className="hover:underline">Facebook</a>
          <a href="#" className="hover:underline">Instagram</a>
          <a href="#" className="hover:underline">Twitter</a>
        </div>
        <p className="mt-4 text-sm">© {new Date().getFullYear()} Sowjanya Enterprises. All rights reserved.</p>
      </div>
    </footer>
  );
}
