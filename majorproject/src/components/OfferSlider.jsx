
import React, { useEffect, useState } from "react";

function OfferSlider() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);

  const API = "https://foodie-1-ck6c.onrender.com/api/offers";

  const fetchOffers = async () => {
    try {
      const response = await fetch(API);
      const data = await response.json();

      if (response.ok) {
        const activeOffers = (data.offers || []).filter(
          (offer) =>
            offer.isActive !== false &&
            new Date(offer.expiryDate) > new Date()
        );

        setOffers(activeOffers);
        setCurrent(0);
      }
    } catch (error) {
      console.log("Offer loading error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
    const interval = setInterval(fetchOffers, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (offers.length <= 1) return;

    const slider = setInterval(() => {
      setCurrent((prev) => (prev + 1) % offers.length);
    }, 4000);

    return () => clearInterval(slider);
  }, [offers]);

  if (loading || offers.length === 0) return null;

  const offer = offers[current];

  return (
    <section className="w-full px-3 sm:px-5 md:px-8 lg:px-10 py-8 sm:py-10 overflow-hidden">

      <div className="mb-5 sm:mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#2D3028]">
          Special Offers
        </h2>

        <p className="text-sm sm:text-base text-[#77766F] mt-1">
          Grab exciting discounts on your favourite food!
        </p>
      </div>

      <div
        key={offer._id}
        className="relative w-full min-w-0 overflow-hidden rounded-2xl sm:rounded-3xl
        bg-[#E96B58] text-white shadow-lg
        p-5 sm:p-7 md:p-10 lg:p-12 flex items-center"
      >

        <div className="relative z-10 w-full md:w-3/4">

          <p className="text-xs sm:text-sm font-bold uppercase tracking-[2px] sm:tracking-[3px] text-white/90">
            Special Foodie Offer
          </p>

          <h3 className="text-xl sm:text-2xl md:text-4xl font-extrabold mt-3 sm:mt-4 ">
            {offer.title}
          </h3>

          <p className="text-4xl sm:text-5xl md:text-6xl font-black mt-3 sm:mt-4">
            {offer.discountPercentage}% OFF
          </p>

          <p className="text-sm sm:text-base mt-3 sm:mt-4 text-white/95 leading-relaxed">
            {offer.description}
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 sm:gap-5 mt-5 sm:mt-6">

            <div className="w-full sm:w-auto bg-white text-[#E3432E] rounded-xl px-5 sm:px-6 py-3 shadow-md">
              <p className="text-xs font-semibold">
                USE COUPON CODE
              </p>

              <p className="text-lg sm:text-xl font-extrabold tracking-widest break-all">
                {offer.couponCode}
              </p>
            </div>

            <div className="text-xs sm:text-sm text-white/95 leading-relaxed">
              <p>Minimum Order: ₹{offer.minimumOrderAmount}</p>

              <p className="mt-1">
                Valid Till: {new Date(offer.expiryDate).toLocaleDateString()}
              </p>
            </div>

          </div>
        </div>

        <div className="absolute -right-16 -bottom-24 w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full border border-white/10 pointer-events-none" />

      </div>

      {offers.length > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          {offers.map((item, index) => (
            <button
              key={item._id}
              onClick={() => setCurrent(index)}
              className={`h-2.5 rounded-full transition-all ${
                current === index
                  ? "w-8 bg-[#E3432E]"
                  : "w-2.5 bg-[#D8CFC5]"
              }`}
              aria-label={`Show offer ${index + 1}`}
            />
          ))}
        </div>
      )}

    </section>
  );
}

export default OfferSlider;
