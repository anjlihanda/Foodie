
import React, { useState } from "react";

function RestaurantLocation() {
  const [restaurantName, setRestaurantName] = useState("");
  const [restaurantAddress, setRestaurantAddress] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  // GET CURRENT GPS LOCATION
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setMessage("Your browser does not support GPS location.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
        setMessage("Current location detected successfully!");
      },
      () => {
        setMessage("Location permission denied. Please allow location access.");
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };

  // SAVE LOCATION TO BACKEND
  const saveLocation = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!restaurantName.trim() || !restaurantAddress.trim()) {
      setMessage("Please enter restaurant name and address.");
      return;
    }

    if (latitude === "" || longitude === "") {
      setMessage("Please detect your current GPS location first.");
      return;
    }

    try {
      setSaving(true);

      const token = localStorage.getItem("foodieToken");

      const response = await fetch(
        "https://foodie-1-ck6c.onrender.com/api/restaurants/location",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            restaurantName,
            restaurantAddress,
            latitude,
            longitude,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Restaurant location saved successfully!");
      } else {
        setMessage(data.message || "Unable to save location.");
      }
    } catch (error) {
      console.log(error);
      setMessage("Server error. Please check backend.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full min-w-0 border border-[#EAE5DA] rounded-xl p-3 text-sm sm:text-base outline-none focus:border-[#E3432E]";

  return (
    <div className="bg-white border border-[#EAE5DA] rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 shadow-sm mt-6 min-w-0">

      <h2 className="text-lg sm:text-xl font-bold text-[#2D3028]">
        Restaurant Location
      </h2>

      <p className="text-xs sm:text-sm text-[#77766F] mt-1 mb-4">
        Save your restaurant's current GPS location for delivery tracking.
      </p>

      <form onSubmit={saveLocation} className="space-y-3">

        <input
          type="text"
          placeholder="Restaurant Name"
          value={restaurantName}
          onChange={(e) => setRestaurantName(e.target.value)}
          className={inputClass}
        />

        <textarea
          placeholder="Restaurant Address"
          value={restaurantAddress}
          onChange={(e) => setRestaurantAddress(e.target.value)}
          className={`${inputClass} resize-y`}
          rows="3"
        />

        <button
          type="button"
          onClick={getCurrentLocation}
          className="w-full bg-green-600 text-white py-3 px-3 rounded-xl text-sm sm:text-base font-semibold hover:bg-green-700"
        >
          Get Current GPS Location
        </button>

        {latitude !== "" && longitude !== "" && (
          <div className="bg-[#FAF8F2] rounded-xl p-3 min-w-0">
            <p className="text-xs sm:text-sm text-[#77766F] break-all">
              Latitude: {latitude}
            </p>
            <p className="text-xs sm:text-sm text-[#77766F] break-all mt-1">
              Longitude: {longitude}
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-[#E3432E] text-white py-3 px-3 rounded-xl text-sm sm:text-base font-semibold hover:bg-[#c93422] disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Restaurant Location"}
        </button>

        {message && (
          <p className="text-xs sm:text-sm text-center text-[#2D3028] ">
            {message}
          </p>
        )}

      </form>
    </div>
  );
}

export default RestaurantLocation;
