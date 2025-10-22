import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cartItem, addToCart, decreaseQuantity, removeFromCart, clearCart } =
    useContext(CartContext);

  const totalItems = cartItem.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">
        🛒 Your Cart ({totalItems} items)
      </h1>

      {cartItem.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-4">
            {cartItem.map((item) => (
              <div
                key={item.code}
                className="flex flex-col sm:flex-row items-center justify-between border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img
                    src={item.image_url || "https://via.placeholder.com/80"}
                    alt={item.product_name}
                    className="w-20 h-20 object-cover rounded-md"
                  />
                  <div>
                    <h3 className="font-semibold text-lg">
                      {item.product_name}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      Qty: {item.quantity}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-3 sm:mt-0">
                  <button
                    onClick={() => decreaseQuantity(item)}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md transition"
                  >
                    -
                  </button>
                  <span className="px-3 py-2 border rounded-md bg-gray-50">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => addToCart(item)}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md transition"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeFromCart(item)}
                    className="ml-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row justify-between items-center">
            <button
              onClick={clearCart}
              className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 transition"
            >
              Clear Cart
            </button>

            <div className="mt-4 sm:mt-0 text-lg font-semibold">
              Total Items: {totalItems}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
