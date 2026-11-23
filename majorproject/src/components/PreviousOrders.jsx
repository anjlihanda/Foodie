
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = "https://foodie-1-ck6c.onrender.com/api";

function PreviousOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [ratingData, setRatingData] = useState({});
  const [submitting, setSubmitting] = useState({});
  const [ratingMessages, setRatingMessages] = useState({});

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("foodieToken");

      if (!token) {
        setError("Please login to view your orders.");
        return;
      }

      const res = await fetch(`${API}/orders/my-orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Unable to load previous orders.");
        return;
      }

      const orderList = Array.isArray(data) ? data : data.orders || [];

      const previous = orderList.filter((order) =>
        ["delivered", "rejected", "cancelled"].includes(
          (order.status || "").toLowerCase()
        )
      );

      setOrders(previous);
      setError("");
    } catch (err) {
      console.log("Previous Orders Error:", err);
      setError("Server naal connection nahi ho reha.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateRating = (key, field, value) => {
    setRatingData((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: value,
      },
    }));
  };

  const submitReview = async (order, item) => {
    const token = localStorage.getItem("foodieToken");
    const foodId = item.foodId?._id || item.foodId;

    if (!token) {
      setRatingMessages((prev) => ({
        ...prev,
        [order._id]: "Please login first.",
      }));
      return;
    }

    if (!foodId) {
      setRatingMessages((prev) => ({
        ...prev,
        [`${order._id}_${item._id}`]:
          "Food ID unavailable. Rating cannot be submitted.",
      }));
      return;
    }

    const key = `${order._id}_${foodId}`;
    const selected = ratingData[key] || {};

    if (!selected.stars) {
      setRatingMessages((prev) => ({
        ...prev,
        [key]: "Please select stars first.",
      }));
      return;
    }

    try {
      setSubmitting((prev) => ({ ...prev, [key]: true }));
      setRatingMessages((prev) => ({ ...prev, [key]: "" }));

      const res = await fetch(`${API}/ratings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          food: foodId,
          order: order._id,
          stars: selected.stars,
          comment: selected.comment || "",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setRatingMessages((prev) => ({
          ...prev,
          [key]: data.message || "Review submit nahi hoya.",
        }));
        return;
      }

      setRatingMessages((prev) => ({
        ...prev,
        [key]: "Review submitted successfully!",
      }));

      setRatingData((prev) => ({
        ...prev,
        [key]: { ...prev[key], submitted: true },
      }));
    } catch (err) {
      console.log("Rating Error:", err);
      setRatingMessages((prev) => ({
        ...prev,
        [key]: "Server naal connection nahi ho reha.",
      }));
    } finally {
      setSubmitting((prev) => ({ ...prev, [key]: false }));
    }
  };

  const getTotal = (order) => {
    if (order.totalAmount !== undefined) return order.totalAmount;

    return (order.items || []).reduce(
      (total, item) =>
        total + Number(item.price || 0) * Number(item.quantity || 0),
      0
    );
  };

  const getStatusColor = (status) => {
    switch ((status || "").toLowerCase()) {
      case "delivered":
        return "bg-blue-100 text-blue-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <section className="min-h-screen bg-[#FAF8F2] pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-14 px-3 sm:px-5 md:px-8 lg:px-10">
      <div className="max-w-4xl mx-auto">

        {/* PAGE HEADER */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-5 sm:mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2D3028]">
              Previous Orders
            </h1>
            <p className="text-xs sm:text-sm text-[#77766F] mt-1">
              Your completed and past orders.
            </p>
          </div>

          <Link
            to="/my-orders"
            className="w-full sm:w-auto text-center border border-[#E3432E] text-[#E3432E] px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#E3432E] hover:text-white transition"
          >
            Back to My Orders
          </Link>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl sm:rounded-2xl p-6 text-center text-sm sm:text-base text-[#77766F]">
            Loading previous orders...
          </div>
        ) : error ? (
          <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 text-center">
            <p className="text-red-600 text-sm sm:text-base font-semibold">
              {error}
            </p>
            <button
              onClick={() => {
                setLoading(true);
                fetchOrders();
              }}
              className="mt-3 bg-[#E3432E] text-white px-5 py-2.5 rounded-lg text-sm font-semibold"
            >
              Try Again
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE5DA] p-5 sm:p-6 text-center">
            <h2 className="font-bold text-lg text-[#2D3028]">
              No Previous Orders
            </h2>
            <p className="text-sm text-[#77766F] mt-2">
              Your delivered and cancelled orders will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, index) => {
              const isDelivered =
                (order.status || "").toLowerCase() === "delivered";

              return (
                <div
                  key={order._id}
                  className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE5DA] p-3 sm:p-5 md:p-6 shadow-sm min-w-0"
                >
                  {/* ORDER HEADER */}
                  <div className="flex flex-col min-[420px]:flex-row min-[420px]:justify-between min-[420px]:items-start gap-3">
                    <div className="min-w-0">
                      <h2 className="font-bold text-base sm:text-lg text-[#2D3028]">
                        Order #{index + 1}
                      </h2>
                      <p className="text-[11px] sm:text-xs text-[#77766F] mt-1 break-all">
                        Order ID: {order._id}
                      </p>
                      <p className="text-[11px] sm:text-xs text-[#77766F] mt-1">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleString()
                          : "Date unavailable"}
                      </p>
                    </div>

                    <span
                      className={`self-start px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 ${getStatusColor(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <hr className="my-3 sm:my-4 border-[#EAE5DA]" />

                  {/* ORDER ITEMS AND RATINGS */}
                  <div className="space-y-4">
                    {(order.items || []).map((item, i) => {
                      const foodId = item.foodId?._id || item.foodId;
                      const key = `${order._id}_${foodId || i}`;
                      const selected = ratingData[key] || {};

                      return (
                        <div key={item._id || i} className="min-w-0">
                          <div className="flex justify-between items-start gap-3 text-xs sm:text-sm text-[#2D3028]">
                            <span className="min-w-0 ">
                              {item.foodName} × {item.quantity}
                            </span>
                            <span className="font-semibold shrink-0">
                              ₹
                              {Number(item.price || 0) *
                                Number(item.quantity || 0)}
                            </span>
                          </div>

                          {isDelivered && (
                            <div className="mt-3 bg-[#FAF8F2] rounded-lg sm:rounded-xl p-3 sm:p-4">
                              <h4 className="text-sm sm:text-base font-bold text-[#2D3028] ">
                                Rate {item.foodName}
                              </h4>

                              {selected.submitted ? (
                                <p className="text-sm text-green-700 font-semibold mt-2">
                                  Your review has been submitted.
                                </p>
                              ) : (
                                <>
                                  <div className="flex flex-wrap gap-2 mt-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <button
                                        key={star}
                                        type="button"
                                        onClick={() =>
                                          updateRating(key, "stars", star)
                                        }
                                        className={`text-2xl sm:text-3xl ${
                                          star <= (selected.stars || 0)
                                            ? "text-yellow-500"
                                            : "text-gray-300"
                                        }`}
                                      >
                                        ★
                                      </button>
                                    ))}
                                  </div>

                                  <textarea
                                    value={selected.comment || ""}
                                    onChange={(e) =>
                                      updateRating(
                                        key,
                                        "comment",
                                        e.target.value
                                      )
                                    }
                                    maxLength={500}
                                    placeholder="Write your review (optional)"
                                    className="w-full min-w-0 mt-3 p-2.5 sm:p-3 rounded-lg border border-[#EAE5DA] text-sm outline-none focus:border-[#E3432E]"
                                    rows="3"
                                  />

                                  <button
                                    type="button"
                                    disabled={submitting[key]}
                                    onClick={() => submitReview(order, item)}
                                    className="w-full sm:w-auto mt-3 bg-[#E3432E] text-white px-4 py-2.5 rounded-lg text-sm font-semibold disabled:opacity-50"
                                  >
                                    {submitting[key]
                                      ? "Submitting..."
                                      : "Submit Review"}
                                  </button>
                                </>
                              )}

                              {ratingMessages[key] && (
                                <p className="text-xs sm:text-sm mt-2 font-semibold text-green-700 ">
                                  {ratingMessages[key]}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <hr className="my-3 sm:my-4 border-[#EAE5DA]" />

                  {/* DELIVERY ADDRESS AND TOTAL */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="min-w-0">
                      <p className="text-xs text-[#77766F]">
                        Delivery Address
                      </p>
                      <p className="text-sm font-semibold text-[#2D3028] mt-1 ">
                        {order.deliveryAddress || "Not available"}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="text-xs text-[#77766F]">
                        Total Amount
                      </p>
                      <p className="text-lg sm:text-xl font-bold text-[#E3432E] mt-1">
                        ₹{getTotal(order)}
                      </p>
                    </div>
                  </div>

                  {isDelivered && (
                    <div className="mt-3 bg-blue-50 text-blue-700 rounded-lg p-2.5 text-xs sm:text-sm text-center font-semibold">
                      Order Successfully Delivered!
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default PreviousOrders;
