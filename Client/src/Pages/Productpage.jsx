import React, { useEffect, useState } from "react";

export const Productpage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/api/products");
      const data = await response.json();
      setProducts(data.products);
    };

    fetchData();
  }, []);

  return (
    <div className="bg-slate-950 min-h-screen p-6">
      <h1 className="text-3xl text-white font-bold mb-6 text-center">
        Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-slate-900 text-white rounded-xl shadow-lg p-4 hover:scale-105 transition"
          >
            {/* Image Placeholder */}
            <div className="h-40 bg-slate-800 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-slate-400">Image</span>
            </div>

            {/* Name */}
            <h2 className="text-lg font-semibold">{item.name}</h2>

            {/* Brand */}
            <p className="text-slate-400 text-sm">{item.brand}</p>

            {/* Price */}
            <p className="text-sky-400 font-bold mt-2">
              {item.price} PKR
            </p>

            {/* Rating */}
            <p className="text-yellow-400 text-sm mt-1">
              ⭐ {item.rating}
            </p>

            {/* Description */}
            <p className="text-slate-300 text-sm mt-2 line-clamp-2">
              {item.description}
            </p>

            {/* Button */}
            <button className="mt-4 w-full bg-sky-500 hover:bg-sky-600 py-2 rounded-lg font-semibold transition">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};