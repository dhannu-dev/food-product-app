import axios from "axios";

const BASE_URL = "https://world.openfoodfacts.org/";

export const getAllProducts = async (page = 1) => {
  try {
    const res = await axios(`${BASE_URL}${page}.json`);
    return res.data.products || [];
  } catch (error) {
    console.log("Error fetching products :", error);
    return [];
  }
};

export const getAllCategories = async () => {
  try {
    const res = await axios.get(`${BASE_URL}categories.json`);
    return res.data.tags || [];
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
};
