"use client";
import React from "react";

const Maintenance = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100 text-center px-6">
      <h1 className="text-4xl sm:text-5xl font-semibold text-gray-800 mb-4">
        🚧 Site Under Maintenance
      </h1>
      <p className="text-lg text-gray-600 max-w-lg">
        We’re currently performing scheduled maintenance to improve your experience. 
        Please check back soon.
      </p>
    </div>
  );
};

export default Maintenance;
