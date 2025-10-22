import React, { useContext, useEffect, useState } from "react";
import { getAllCategories, getAllProducts } from "../services/api";
import { getNutritionColor } from "../utils/utils";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [serachItem, setSearchItem] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchProducts(2);
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const data = await getAllCategories();
    setCategories(data.slice(0, 20));
  };

  const fetchProducts = async (pageNumber) => {
    if (pageNumber === 1) setLoading(true);
    const data = await getAllProducts(pageNumber);
    setProducts((prev) => [...prev, ...data]);
    setLoading(false);
    setLoadingMore(false);
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    setLoadingMore(true);
    fetchProducts(nextPage);
  };

  const filterSearch = products
    .filter((product) => {
      if (/^\d+$/.test(serachItem)) {
        return product.code?.includes(serachItem);
      } else {
        return product.product_name
          ?.toLowerCase()
          .includes(serachItem.toLowerCase());
      }
    })
    .filter((product) => {
      if (!selectedCategory) return true;
      return product.categories
        ?.toLowerCase()
        .includes(selectedCategory.toLowerCase());
    })
    .sort((a, b) => {
      const nameA = a.product_name?.toLowerCase() || "";
      const nameB = b.product_name?.toLowerCase() || "";
      if (sortOrder === "asc") return nameA.localeCompare(nameB);
      if (sortOrder === "desc") return nameB.localeCompare(nameA);
      return 0;
    });

  if (loading)
    return (
      <p className="text-center mt-20 text-xl font-medium">
        Loading products...
      </p>
    );

  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-10">
        Food Products
      </h1>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        >
          <option value="">Sort By</option>
          <option value="asc">A to Z</option>
          <option value="desc">Z to A</option>
        </select>

        <input
          type="text"
          value={serachItem}
          placeholder="Search by name or barcode..."
          onChange={(e) => setSearchItem(e.target.value)}
          className="w-full sm:w-80 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        >
          <option value="">All Categories</option>
          {categories.map((cat, i) => (
            <option key={i} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filterSearch.map((product, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl shadow hover:shadow-lg transition duration-300 flex flex-col"
          >
            <Link to={`product/${product.code}`} className="flex-1">
              <img
                src={product.image_url || "https://via.placeholder.com/150"}
                alt={product.product_name || "No Name"}
                className="w-full h-48 object-cover rounded-t-xl"
              />
              <div className="p-4">
                <h2 className="text-lg font-semibold mb-1">
                  {product.product_name || "No Name"}
                </h2>
                <p className="text-sm text-gray-500 mb-1">
                  <strong>Category:</strong> {product.categories || "N/A"}
                </p>
                <p className="text-sm text-gray-500 mb-1">
                  <strong>Ingredients:</strong>{" "}
                  {product.ingredients_text
                    ? product.ingredients_text.slice(0, 60) + "..."
                    : "N/A"}
                </p>
                <p className="mt-2 text-sm font-semibold">
                  Nutrition Grade:{" "}
                  <span
                    className={`font-bold ${getNutritionColor(
                      product.nutrition_grades
                    )}`}
                  >
                    {product.nutrition_grades?.toUpperCase() || "N/A"}
                  </span>
                </p>
              </div>
            </Link>
            <button
              onClick={() => addToCart(product)}
              className="m-4 mt-auto bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center mt-8">
        <button
          onClick={loadMore}
          disabled={loadingMore}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          {loadingMore ? "Loading..." : "Load More"}
        </button>
      </div>
    </div>
  );
}
