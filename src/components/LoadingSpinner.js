import React from "react";

const LoadingSpinner = ({ fullPage = false, message = "Loading..." }) => {
  if (fullPage) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-white">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-teal-100 rounded-full"></div>
          <div
            className="absolute top-0 left-0 w-16 h-16 border-4 border-t-transparent animate-spin rounded-full"
            style={{ borderTopColor: "#4B707A" }}
          ></div>
        </div>
        {message && (
          <p className="mt-6 text-gray-500 font-semibold text-sm uppercase tracking-widest">
            {message}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center py-12">
      <div className="relative">
        <div className="w-10 h-10 border-4 border-teal-100 rounded-full"></div>
        <div
          className="absolute top-0 left-0 w-10 h-10 border-4 border-t-transparent animate-spin rounded-full"
          style={{ borderTopColor: "#4B707A" }}
        ></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
