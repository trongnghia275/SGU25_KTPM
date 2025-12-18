import axios from "axios";
import React, { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import ViewProductModal from "../components/ViewProductModal.jsx";
import EditProductModal from "../components/EditProductModal.jsx";

const List = ({ token }) => {
  const [list, setList] = useState([]);

  // modal states
  const [viewProduct, setViewProduct] = useState(null);
  const [editProduct, setEditProduct] = useState(null);

  // filter states
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterSubCategory, setFilterSubCategory] = useState("");
  const [filterBestseller, setFilterBestseller] = useState("");

  // ======================
  // Fetch product list
  // ======================
  const fetchList = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/product/list`
      );

      if (res.data.success) {
        setList(res.data.products);
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    }
  };

  // ======================
  // Remove product
  // ======================
  const removeProduct = async (id) => {
    if (!window.confirm("Are you sure to delete this product?")) return;

    try {
      const res = await axios.post(
        `${backendUrl}/api/product/remove`,
        { id },
        { headers: { token } }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        fetchList();
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  // ======================
  // Modal handlers
  // ======================
  const handleView = (product) => setViewProduct(product);
  const handleEdit = (product) => setEditProduct(product);

  // 🔑 reload list after edit
  const handleUpdated = () => {
    fetchList();
  };

  // ======================
  // Filter + Search logic
  // ======================
  const filteredList = list.filter((item) => {
    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory = filterCategory
      ? item.category === filterCategory
      : true;

    const matchSubCategory = filterSubCategory
      ? item.subCategory === filterSubCategory
      : true;

    const matchBestseller =
      filterBestseller === ""
        ? true
        : String(item.bestseller) === filterBestseller;

    return (
      matchSearch &&
      matchCategory &&
      matchSubCategory &&
      matchBestseller
    );
  });

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <>
      <p className="mb-3 font-medium">All Products List</p>

      {/* ===== Filter Bar ===== */}
      <div className="flex flex-wrap gap-3 mb-4 items-center">
        <input
          type="text"
          placeholder="Search product name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 w-60"
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="border px-3 py-2"
        >
          <option value="">All Categories</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Kids">Kids</option>
        </select>

        <select
          value={filterSubCategory}
          onChange={(e) => setFilterSubCategory(e.target.value)}
          className="border px-3 py-2"
        >
          <option value="">All SubCategories</option>
          <option value="Topwear">Topwear</option>
          <option value="Bottomwear">Bottomwear</option>
          <option value="Winterwear">Winterwear</option>
        </select>

        <select
          value={filterBestseller}
          onChange={(e) => setFilterBestseller(e.target.value)}
          className="border px-3 py-2"
        >
          <option value="">All</option>
          <option value="true">Bestseller</option>
          <option value="false">Normal</option>
        </select>
      </div>

      {/* ===== Table Header ===== */}
      <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm">
        <b>Image</b>
        <b>Name</b>
        <b>Category</b>
        <b>Price</b>
        <b className="text-center">Action</b>
      </div>

      {/* ===== Product Rows ===== */}
      {filteredList.length === 0 && (
        <p className="text-center text-gray-500 mt-5">
          No products found
        </p>
      )}

      {filteredList.map((item) => (
        <div
          key={item._id}
          className="grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border text-sm"
        >
          <img
            className="w-12"
            src={item.image?.[0]}
            alt=""
          />
          <p>{item.name}</p>
          <p>{item.category}</p>
          <p>
            {currency}
            {item.price}
          </p>

          <div className="flex justify-end md:justify-center gap-3">
            <span
              onClick={() => handleView(item)}
              className="cursor-pointer text-blue-600 hover:underline"
            >
              View
            </span>

            <span
              onClick={() => handleEdit(item)}
              className="cursor-pointer text-green-600 hover:underline"
            >
              Edit
            </span>

            <span
              onClick={() => removeProduct(item._id)}
              className="cursor-pointer text-red-600 hover:underline"
            >
              X
            </span>
          </div>
        </div>
      ))}

      {/* ===== View Modal ===== */}
      {viewProduct && (
        <ViewProductModal
          product={viewProduct}
          onClose={() => setViewProduct(null)}
        />
      )}

      {/* ===== Edit Modal ===== */}
      {editProduct && (
        <EditProductModal
          product={editProduct}
          onClose={() => setEditProduct(null)}
          onUpdated={handleUpdated}
        />
      )}
    </>
  );
};

export default List;
