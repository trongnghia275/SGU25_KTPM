import React from "react";

const ViewProductModal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white w-[90%] max-w-lg rounded-lg p-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-2xl font-semibold mb-4 text-center">
          Product Details
        </h2>

        {/* Image */}
        <div className="flex justify-center mb-4">
          <img
            src={product.image?.[0]}
            alt={product.name}
            className="w-48 h-48 object-cover rounded-md border"
          />
        </div>

        {/* Product info */}
        <div className="space-y-2 text-sm">
          <p>
            <span className="font-semibold">Name:</span> {product.name}
          </p>

          <p>
            <span className="font-semibold">Category:</span>{" "}
            {product.category}
          </p>

          <p>
            <span className="font-semibold">Price:</span> ${product.price}
          </p>

          <p>
            <span className="font-semibold">Sizes:</span>{" "}
            {product.sizes?.join(", ")}
          </p>

          <p>
            <span className="font-semibold">Description:</span>{" "}
            {product.description}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-black"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewProductModal;
