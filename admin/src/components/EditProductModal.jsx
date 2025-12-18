import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const sizesList = ["S", "M", "L", "XL", "XXL"];

const EditProductModal = ({ product, onClose, onUpdated }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [price, setPrice] = useState("");
  const [sizes, setSizes] = useState([]);
  const [bestseller, setBestseller] = useState(false);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // init data
  useEffect(() => {
    if (!product) return;

    setName(product.name || "");
    setDescription(product.description || "");
    setCategory(product.category || "Men");
    setSubCategory(product.subCategory || "Topwear");
    setPrice(product.price || "");
    setSizes(
        Array.isArray(product.sizes)
        ? product.sizes
        : typeof product.sizes === "string"
        ? product.sizes.split(",")
        : []
    );
    setBestseller(Boolean(product.bestseller));
  }, [product]);

  const toggleSize = (size) => {
    setSizes((prev) =>
      prev.includes(size)
        ? prev.filter((s) => s !== size)
        : [...prev, size]
    );
  };

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("id", product._id);
      data.append("name", name);
      data.append("description", description);
      data.append("category", category);
      data.append("subCategory", subCategory);
      data.append("price", price);
      data.append("sizes", JSON.stringify(sizes));
      data.append("bestseller", bestseller);

      // ⚠️ QUAN TRỌNG: image1..image4
      images.forEach((img, index) => {
        data.append(`image${index + 1}`, img);
      });

      const res = await axios.post(
        `${backendUrl}/api/product/update`,
        data,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      if (res.data.success) {
        toast.success("Product updated successfully");
        onUpdated();
        onClose();
      } else {
        toast.error(res.data.message || "Update failed");
      }
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to update product"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 w-[500px] rounded"
      >
        <h2 className="text-lg font-semibold mb-4">Edit Product</h2>

        <label className="block mb-2">Upload Image</label>
        {product?.image?.[0] && (
          <img src={product.image[0]} alt="" className="w-24 mb-2" />
        )}
        <input type="file" multiple onChange={handleImageChange} />

        <input
          className="border w-full mt-3 p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Product name"
        />

        <textarea
          className="border w-full mt-3 p-2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />

        <div className="flex gap-2 mt-3">
          <select
            className="border p-2 flex-1"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
          </select>

          <select
            className="border p-2 flex-1"
            value={subCategory}
            onChange={(e) => setSubCategory(e.target.value)}
          >
            <option>Topwear</option>
            <option>Bottomwear</option>
            <option>Winterwear</option>
          </select>

          <input
            className="border p-2 w-24"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price"
          />
        </div>

        <div className="flex gap-2 mt-3">
          {sizesList.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => toggleSize(s)}
              className={`px-3 py-1 border ${
                sizes.includes(s) ? "bg-black text-white" : ""
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 mt-3">
          <input
            type="checkbox"
            checked={bestseller}
            onChange={(e) => setBestseller(e.target.checked)}
          />
          Add to bestseller
        </label>

        <div className="flex justify-end gap-2 mt-5">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button
            type="submit"
            className="bg-black text-white px-4 py-2"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};


export default EditProductModal;
