import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${id}.json`
        );
        setProduct(res.data.product);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product)
    return <p className="text-center mt-20 text-xl">Loading product...</p>;

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 bg-gray-50 min-h-screen">
      <div className="flex flex-col items-center">
        <img
          src={product.image_url || "https://via.placeholder.com/300"}
          alt={product.product_name}
          className="w-60 sm:w-80 md:w-96 rounded-lg shadow mb-4 object-cover"
        />
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-4">
          {product.product_name}
        </h1>

        <div className="w-full sm:w-3/4 md:w-2/3 bg-white p-4 rounded-lg shadow space-y-2">
          <p>
            <strong>Category:</strong> {product.categories || "N/A"}
          </p>
          <p>
            <strong>Ingredients:</strong> {product.ingredients_text || "N/A"}
          </p>
          <p>
            <strong>Nutrition Grade:</strong>{" "}
            <span className="font-semibold text-green-600">
              {product.nutrition_grades?.toUpperCase() || "N/A"}
            </span>
          </p>

          {product.nutriments && (
            <div className="mt-4">
              <h3 className="font-semibold text-lg mb-2">
                Nutrition Values (per 100g)
              </h3>
              <ul className="list-disc ml-5 space-y-1 text-sm sm:text-base">
                <li>
                  Energy: {product.nutriments["energy-kcal_100g"] || "N/A"} kcal
                </li>
                <li>Fat: {product.nutriments.fat_100g || "N/A"} g</li>
                <li>
                  Carbs: {product.nutriments.carbohydrates_100g || "N/A"} g
                </li>
                <li>Proteins: {product.nutriments.proteins_100g || "N/A"} g</li>
              </ul>
            </div>
          )}

          {product.labels && (
            <p className="mt-4 text-sm sm:text-base">
              <strong>Labels:</strong> {product.labels}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
