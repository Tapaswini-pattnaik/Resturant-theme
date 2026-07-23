import bowl1 from "../assets/bowl1.webp";
import bowl2 from "../assets/bowl2.webp";
import ramen from "../assets/ramen.webp";

function Hero() {
  return (
    <section className="bg-[#121212] min-h-screen">
      <div className="max-w-7xl mx-auto px-10 pt-44 grid grid-cols-2 items-center">

        {/* Left Side */}
        <div>

          <h1 className="text-[#d9c18b] text-7xl leading-tight font-serif">
            Where Cravings
            <br />
            Meet Their
            <br />
            Perfect
            <br />
            Match
          </h1>

          <p className="text-gray-300 mt-8 text-lg max-w-md leading-8">
            Discover bold flavors and unforgettable dishes in a place where
            every craving is satisfied with the perfect bite, crafted just for
            you.
          </p>

          <button className="mt-10 border border-[#d9c18b] px-8 py-4 text-[#d9c18b] hover:bg-[#d9c18b] hover:text-black duration-300">
            BOOK YOUR TABLE
          </button>

          <div className="mt-12 flex items-center gap-4">
            <h2 className="text-white text-4xl">4.8/5</h2>

            <span className="text-yellow-400 text-2xl">
              ★★★★★
            </span>

            <span className="text-gray-300">
              Average Rating
            </span>
          </div>

        </div>

        {/* Right Side */}
        <div className="relative h-[650px]">

          <img
            src={bowl1}
            alt="Bowl 1"
            className="absolute top-0 right-24 w-56 rounded-full"
          />

          <img
            src={bowl2}
            alt="Bowl 2"
            className="absolute top-48 right-0 w-40 rounded-full"
          />

          <img
            src={ramen}
            alt="Ramen"
            className="absolute bottom-0 right-16 w-96 rounded-full"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;