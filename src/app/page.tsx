"use client";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-yellow-50 px-6 py-12">
      {/* Front Image */}
      <img
        src="/Ali-pizza.jpg"
        alt="Pizza Shop"
        className="w-full max-w-2xl rounded-2xl shadow-lg mb-8"
      />

      {/* Title */}
      <h1 className="text-4xl font-bold text-red-600 mb-4 text-center">
        Welcome to Delicious Pizza Shop
      </h1>

      {/* Tagline */}
      <p className="text-lg text-gray-700 text-center max-w-xl mb-6">
        Freshly baked pizzas with cheesy goodness. Order now and taste the best
        in town!
      </p>

      {/* Button */}
      <button className="px-6 py-3 bg-red-500 text-white font-semibold rounded-full shadow-md hover:bg-red-600 transition">
        Order Now
      </button>
    </main>
  );
};

export default HomePage;
