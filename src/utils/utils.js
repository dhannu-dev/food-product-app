export const getNutritionColor = (grade) => {
  const nutritionColors = {
    a: "text-green-600",
    b: "text-lime-600",
    c: "text-yellow-600",
    d: "text-orange-500",
    e: "text-red-600",
  };

  return nutritionColors[grade?.toLowerCase()] || "text-gray-500";
};
