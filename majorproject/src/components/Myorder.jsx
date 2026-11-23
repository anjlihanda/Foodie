
import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";

const API = "https://foodie-1-ck6c.onrender.com/api";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notification, setNotification] = useState("");
  const previousOrdersRef = useRef([]);

  const fetchOrders = async (showLoader = false) => {
    try {
      if (showLoader) setLoading(true);

      const token = localStorage.getItem("foodieToken");

      if (!token) {
        setError("Please login to view your orders.");
        setLoading(false);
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
        setError(data.message || "Unable to load orders.");
        return;
      }

      const orderList = Array.isArray(data)
        ? data
        : data.orders || [];

      const oldOrders = previousOrdersRef.current;

      const delivered = orderList.some((newOrder) => {
        const oldOrder = oldOrders.find(
          (item) => item._id === newOrder._id
        );

        return (
          oldOrder &&
          oldOrder.status !== "Delivered" &&
          newOrder.status === "Delivered"
        );
      });

      if (delivered) {
        setNotification(
          "Your order has been successfully delivered!"
        );
      }

      previousOrdersRef.current = orderList;
      setOrders(orderList);
      setError("");
    } catch (err) {
      console.log("Fetch Orders Error:", err);

      if (showLoader) {
        setError("Server naal connection nahi ho reha.");
      }
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(true);

    const interval = setInterval(
      () => fetchOrders(false),
      5000
    );

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(
      () => setNotification(""),
      5000
    );

    return () => clearTimeout(timer);
  }, [notification]);

  const trackingSteps = [
    "Placed",
    "Accepted",
    "Preparing",
    "Out for Delivery",
    "Delivered",
  ];

  const getCurrentStep = (status) => {
    const index = trackingSteps.findIndex(
      (step) =>
        step.toLowerCase() ===
        (status || "Placed").toLowerCase()
    );

    return index === -1 ? 0 : index;
  };

  const getTotal = (order) => {
    if (order.totalAmount !== undefined) {
      return order.totalAmount;
    }

    return (order.items || []).reduce(
      (total, item) =>
        total +
        Number(item.price || 0) *
          Number(item.quantity || 0),
      0
    );
  };

  const getStatusColor = (status) => {
    switch ((status || "Placed").toLowerCase()) {
      case "accepted":
        return "bg-green-100 text-green-700";

      case "preparing":
        return "bg-orange-100 text-orange-700";

      case "out for delivery":
        return "bg-purple-100 text-purple-700";

      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  const currentOrders = orders.filter(
    (order) =>
      !["delivered", "rejected", "cancelled"].includes(
        (order.status || "Placed").toLowerCase()
      )
  );

  return (
    <section className="min-h-screen bg-[#FAF8F2] pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-14 px-3 sm:px-5 md:px-8 lg:px-10">

      {notification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md bg-green-600 text-white px-4 sm:px-5 py-3 sm:py-4 rounded-xl shadow-lg text-center text-sm sm:text-base font-semibold">
          ✓ {notification}
        </div>
      )}

      <div className="max-w-4xl mx-auto">

        {/* PAGE HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-5 sm:mb-6">

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2D3028]">
              My Orders
            </h1>

            <p className="text-xs sm:text-sm text-[#77766F] mt-1">
              Track your current food orders.
            </p>

            <p className="text-xs text-green-600 mt-1">
              ● Order status updates automatically
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex gap-2 w-full lg:w-auto">

            <button
              onClick={() => fetchOrders(true)}
              className="border border-[#E3432E] text-[#E3432E] px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold hover:bg-[#E3432E] hover:text-white transition"
            >
              Refresh
            </button>

            <Link
              to="/profile"
              className="border border-[#E3432E] text-[#E3432E] px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-center hover:bg-[#E3432E] hover:text-white transition"
            >
              Back to Profile
            </Link>

          </div>
        </div>

        {loading ? (

          <div className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE5DA] p-6 sm:p-8 text-center text-sm sm:text-base text-[#77766F]">
            Loading orders...
          </div>

        ) : error ? (

          <div className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE5DA] p-5 sm:p-6 text-center">

            <p className="text-red-600 text-sm sm:text-base font-semibold">
              {error}
            </p>

            <button
              onClick={() => fetchOrders(true)}
              className="mt-4 bg-[#E3432E] text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
            >
              Try Again
            </button>

          </div>

        ) : (

          <>

            {currentOrders.length === 0 ? (

              <div className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE5DA] p-5 sm:p-8 text-center">

                <h2 className="text-lg sm:text-xl font-bold text-[#2D3028]">
                  No Current Orders
                </h2>

                <p className="text-sm text-[#77766F] mt-2">
                  You don't have any active orders right now.
                </p>

                <Link
                  to="/#menu"
                  className="inline-block mt-4 bg-[#E3432E] text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
                >
                  Explore Menu
                </Link>

              </div>

            ) : (

              <div className="space-y-4 sm:space-y-5">

                {currentOrders.map((order, index) => {

                  const status = order.status || "Placed";

                  const currentStep = getCurrentStep(status);

                  const address = (
                    order.deliveryAddress || ""
                  ).trim();

                  // Restaurant Admin saved GPS location
                  const restaurant =
                    order.restaurantLocation || {};

                  const hasRestaurantGPS =
                    restaurant.latitude != null &&
                    restaurant.longitude != null &&
                    Number.isFinite(
                      Number(restaurant.latitude)
                    ) &&
                    Number.isFinite(
                      Number(restaurant.longitude)
                    ) &&
                    Number(restaurant.latitude) >= -90 &&
                    Number(restaurant.latitude) <= 90 &&
                    Number(restaurant.longitude) >= -180 &&
                    Number(restaurant.longitude) <= 180;

                  // Customer manual address is destination
                  const showRoute =
                    hasRestaurantGPS &&
                    address.length > 0 &&
                    [
                      "accepted",
                      "preparing",
                      "out for delivery",
                    ].includes(status.toLowerCase());

                  const restaurantCoords = showRoute
                    ? `${restaurant.latitude},${restaurant.longitude}`
                    : "";

                  // Embedded Google Maps route
                  const mapUrl = showRoute
                    ? `https://www.google.com/maps?output=embed&saddr=${encodeURIComponent(
                        restaurantCoords
                      )}&daddr=${encodeURIComponent(address)}`
                    : address
                    ? `https://www.google.com/maps?q=${encodeURIComponent(
                        address
                      )}&output=embed`
                    : "";

                  // Google Maps directions link
                  const directionsUrl = showRoute
                    ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
                        restaurantCoords
                      )}&destination=${encodeURIComponent(
                        address
                      )}&travelmode=driving`
                    : address
                    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        address
                      )}`
                    : "";

                  return (

                    <div
                      key={order._id}
                      className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE5DA] p-3 sm:p-5 md:p-6 shadow-sm min-w-0"
                    >

                      {/* ORDER HEADER */}
                      <div className="flex flex-col min-[420px]:flex-row min-[420px]:justify-between min-[420px]:items-start gap-3">

                        <div className="min-w-0">

                          <h2 className="text-base sm:text-lg font-bold text-[#2D3028]">
                            Current Order #{index + 1}
                          </h2>

                          <p className="text-[11px] sm:text-xs text-[#77766F] mt-1 break-all">
                            Order ID: {order._id}
                          </p>

                          <p className="text-[11px] sm:text-xs text-[#77766F] mt-1">
                            {order.createdAt
                              ? new Date(
                                  order.createdAt
                                ).toLocaleString()
                              : "Date unavailable"}
                          </p>

                        </div>

                        <span
                          className={`self-start px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 ${getStatusColor(
                            status
                          )}`}
                        >
                          {status}
                        </span>

                      </div>

                      {/* ORDER TRACKING */}
                      <div className="mt-4 mb-3 bg-[#FAF8F2] rounded-xl p-3 sm:p-4">

                        <h3 className="font-bold text-sm sm:text-base text-[#2D3028] mb-3">
                          Order Tracking
                        </h3>

                        <div className="space-y-3">

                          {trackingSteps.map((step, i) => {

                            const completed =
                              i <= currentStep;

                            const current =
                              i === currentStep;

                            return (

                              <div
                                key={step}
                                className="flex items-center gap-2 sm:gap-3"
                              >

                                <div
                                  className={`w-7 h-7 sm:w-8 sm:h-8 shrink-0 rounded-full flex items-center justify-center text-xs font-bold ${
                                    completed
                                      ? "bg-green-600 text-white"
                                      : "bg-gray-200 text-gray-500"
                                  }`}
                                >
                                  {completed ? "✓" : i + 1}
                                </div>

                                <div className="flex-1 min-w-0">

                                  <p
                                    className={`text-xs sm:text-sm ${
                                      current
                                        ? "font-bold text-[#E3432E]"
                                        : completed
                                        ? "font-semibold text-green-700"
                                        : "text-[#77766F]"
                                    }`}
                                  >
                                    {step}
                                  </p>

                                  {current && (
                                    <p className="text-[11px] sm:text-xs text-[#77766F] mt-0.5">
                                      Current Order Status
                                    </p>
                                  )}

                                </div>

                                {current && (
                                  <span className="text-[10px] sm:text-xs font-semibold text-[#E3432E] shrink-0">
                                    Current
                                  </span>
                                )}

                              </div>

                            );
                          })}

                        </div>
                      </div>

                      {/* GOOGLE MAP */}
                      {mapUrl && (

                        <div className="mt-4 mb-4">

                          <div className="flex flex-wrap justify-between items-center gap-2 mb-2">

                            <h3 className="font-bold text-sm sm:text-base text-[#2D3028]">
                              {showRoute
                                ? "Restaurant to Your Location"
                                : "Delivery Location"}
                            </h3>

                            <a
                              href={directionsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs sm:text-sm font-semibold text-[#E3432E]"
                            >
                              Open Map
                            </a>

                          </div>

                          <iframe
                            title={`Map for order ${order._id}`}
                            src={mapUrl}
                            width="100%"
                            height="220"
                            className="h-44 sm:h-52 md:h-56 w-full rounded-xl border border-[#EAE5DA]"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                          />

                          <div className="flex flex-col gap-2 mt-3 text-xs text-[#77766F]">

                            {showRoute ? (

                              <>
                                <span className="break-words">
                                  📍 Restaurant:{" "}
                                  {restaurant.restaurantName || "Foodie"}
                                </span>

                                <span className="break-words">
                                  📍 Customer: {address}
                                </span>

                                <span className="text-green-700 font-semibold">
                                  Restaurant-to-Customer Route
                                </span>
                              </>

                            ) : (

                              <span>
                                Restaurant-to-customer route will appear after
                                acceptance when restaurant GPS is available.
                              </span>

                            )}

                          </div>

                        </div>

                      )}

                      <hr className="my-4 border-[#EAE5DA]" />

                      {/* ORDERED ITEMS */}
                      <h3 className="font-bold text-sm sm:text-base text-[#2D3028] mb-3">
                        Ordered Items
                      </h3>

                      <div className="space-y-3">

                        {(order.items || []).map((item, i) => (

                          <div
                            key={item._id || i}
                            className="flex justify-between items-start gap-3 text-xs sm:text-sm text-[#2D3028]"
                          >

                            <span className="min-w-0 break-words">
                              {item.foodName} × {item.quantity}
                            </span>

                            <span className="font-semibold shrink-0">
                              ₹
                              {Number(item.price || 0) *
                                Number(item.quantity || 0)}
                            </span>

                          </div>

                        ))}

                      </div>

                      <hr className="my-4 border-[#EAE5DA]" />

                      {/* DELIVERY ADDRESS AND TOTAL */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div className="min-w-0">

                          <p className="text-xs text-[#77766F]">
                            Delivery Address
                          </p>

                          <p className="font-semibold text-sm text-[#2D3028] mt-1 ">
                            {address || "No address available"}
                          </p>

                        </div>

                        <div>

                          <p className="text-xs text-[#77766F]">
                            Total Amount
                          </p>

                          <p className="text-lg sm:text-xl font-bold text-[#E3432E] mt-1">
                            ₹{getTotal(order)}
                          </p>

                        </div>

                      </div>

                    </div>

                  );

                })}

              </div>

            )}

            <Link
              to="/previous-orders"
              className="block mt-5 w-full text-center bg-[#E3432E] text-white px-4 sm:px-5 py-3 rounded-xl text-sm sm:text-base font-semibold hover:bg-[#c93624] transition"
            >
              View Previous Orders
            </Link>

          </>

        )}

      </div>

    </section>
  );
}

export default MyOrders;
