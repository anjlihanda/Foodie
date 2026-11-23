
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./Cartcontext";

const Cart = () => {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    cartTotal,
    cartCount,
  } = useCart();

  const navigate = useNavigate();

  const getFoodImage = (food) => {
    if (!food.image) {
      return "https://placehold.co/300x300?text=Food";
    }

    if (food.image.startsWith("http")) {
      return food.image;
    }

    return `https://images.unsplash.com/${food.image}?auto=format&fit=crop&w=300&h=300&q=80`;
  };

  return (
    <section className="w-full min-h-screen bg-[#FAF8F2] pt-28 sm:pt-32 pb-12 sm:pb-16 px-3 sm:px-5 md:px-8 lg:px-10 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full">

        {/* Heading */}
        <div className="mb-7 sm:mb-10">
          <p className="text-[#E3432E] font-semibold text-xs sm:text-sm uppercase tracking-widest">
            Foodie Shopping
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#2D3028] mt-2">
            Your Cart
          </h1>

          <p className="text-sm sm:text-base text-[#77766F] mt-2">
            Review your delicious food before checkout.
          </p>
        </div>

        {cart.length === 0 ? (

          <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#EAE5DA] p-6 sm:p-10 md:p-16 text-center shadow-sm">

            <div className="text-5xl sm:text-6xl mb-5">🛒</div>

            <h2 className="text-xl sm:text-2xl font-bold text-[#2D3028]">
              Your Cart is Empty!
            </h2>

            <p className="text-sm sm:text-base text-[#77766F] mt-3 mb-7">
              You haven't added any delicious food yet.
            </p>

            <Link
              to="/"
              className="inline-block bg-[#E3432E] text-white px-6 sm:px-7 py-3 rounded-full font-semibold hover:bg-[#B85C38] transition"
            >
              Explore Menu →
            </Link>

          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-5 min-w-0">

              {cart.map((food) => (

                <div
                  key={food._id}
                  className="bg-white rounded-2xl border border-[#EAE5DA] p-3 sm:p-4 md:p-5 flex flex-col min-[480px]:flex-row gap-4 sm:gap-5 shadow-sm min-w-0"
                >

                  <img
                    src={getFoodImage(food)}
                    alt={food.name}
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/300x300?text=Food";
                    }}
                    className="w-full min-[480px]:w-28 md:w-32 h-48 min-[480px]:h-28 md:h-32 object-cover rounded-xl shrink-0"
                  />

                  <div className="flex-1 min-w-0">

                    <div className="flex justify-between items-start gap-3">

                      <div className="min-w-0">
                        <h3 className="text-lg sm:text-xl font-bold text-[#2D3028] ">
                          {food.name}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#77766F] mt-1">
                          {food.category}
                        </p>
                      </div>

                      <button
                        onClick={() => removeFromCart(food._id)}
                        className="text-red-500 text-xs sm:text-sm font-semibold hover:text-red-700 shrink-0"
                      >
                        Remove ✕
                      </button>

                    </div>

                    <p className="text-[#E3432E] font-bold text-lg mt-3">
                      ₹{food.price}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-3">

                      <div className="flex items-center border border-[#EAE5DA] rounded-lg overflow-hidden">

                        <button
                          onClick={() =>
                            updateQuantity(food._id, -1)
                          }
                          className="px-3 sm:px-4 py-2 hover:bg-[#FAF0E8] font-bold"
                        >
                          −
                        </button>

                        <span className="px-3 font-semibold text-[#2D3028]">
                          {food.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(food._id, 1)
                          }
                          className="px-3 sm:px-4 py-2 hover:bg-[#FAF0E8] font-bold"
                        >
                          +
                        </button>

                      </div>

                      <span className="font-bold text-sm sm:text-base text-[#2D3028]">
                        ₹{Number(food.price) * food.quantity}
                      </span>

                    </div>

                  </div>

                </div>

              ))}

              <Link
                to="/"
                className="inline-block text-sm sm:text-base text-[#E3432E] font-semibold hover:underline pt-2"
              >
                ← Continue Shopping
              </Link>

            </div>

            {/* Order Summary */}
            <div className="min-w-0">

              <div className="bg-white rounded-2xl border border-[#EAE5DA] p-5 sm:p-6 shadow-sm lg:sticky lg:top-28">

                <h2 className="text-xl sm:text-2xl font-bold text-[#2D3028] mb-6">
                  Order Summary
                </h2>

                <div className="flex justify-between text-sm sm:text-base text-[#77766F] mb-4 gap-3">
                  <span>Total Items</span>
                  <span>{cartCount}</span>
                </div>

                <div className="flex justify-between text-sm sm:text-base text-[#77766F] mb-4 gap-3">
                  <span>Subtotal</span>
                  <span>₹{cartTotal}</span>
                </div>

                <div className="flex justify-between text-sm sm:text-base text-[#77766F] mb-4 gap-3">
                  <span>Delivery Fee</span>
                  <span>₹0</span>
                </div>

                <div className="border-t border-[#EAE5DA] pt-5 mt-5 flex justify-between items-center gap-3">

                  <span className="font-bold text-base sm:text-lg text-[#2D3028]">
                    Total
                  </span>

                  <span className="font-bold text-xl sm:text-2xl text-[#E3432E]">
                    ₹{cartTotal}
                  </span>

                </div>

                <button
                  onClick={() => navigate("/checkout")}
                  className="w-full bg-[#E3432E] text-white py-3 rounded-xl font-semibold text-sm sm:text-base mt-7 hover:bg-[#B85C38] transition"
                >
                  Proceed to Checkout →
                </button>

              </div>

            </div>

          </div>

        )}

      </div>
    </section>
  );
};

export default Cart;
