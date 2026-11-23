
function Home() {
  return (
    <section
      id="home"
      className="w-full min-h-screen bg-[#FAF8F2] flex items-center pt-28 sm:pt-28 lg:pt-24 pb-10 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-14 items-center">

        {/* Left Content */}
        <div className="text-center md:text-left">

          <h2 className="text-[#E3432E] text-lg sm:text-xl lg:text-2xl font-semibold mb-4 uppercase tracking-widest">
            🍕 Welcome to Foodie
          </h2>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D3028] leading-tight">
            Delicious Food,
            <br />
            <span className="text-[#E3432E]">
              Delivered Fresh!
            </span>
          </h1>

          <p className="text-[#77766F] text-sm sm:text-base leading-7 mt-5 mb-7 max-w-md mx-auto md:mx-0">
            Craving something delicious? Explore our tasty burgers,
            cheesy pizzas, crispy fries and more. Order your
            favourite food and enjoy every bite!
          </p>

          <a
            href="#menu"
            className="inline-block bg-[#E3432E] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#C93422] transition"
          >
            Order Now →
          </a>

          {/* Food Features */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-5 mt-7 text-xs sm:text-sm text-[#2D3028]">
            <span>🍔 Tasty Burgers</span>
            <span>🍕 Cheesy Pizza</span>
            <span>🚚 Fast Delivery</span>
          </div>

        </div>

        {/* Right Food Image */}
        <div className="w-full max-w-xl mx-auto">
          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000&auto=format&fit=crop&q=85"
            alt="Delicious fresh pizza"
            className="w-full h-64 sm:h-80 object-cover rounded-2xl sm:rounded-3xl shadow-xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Home;
