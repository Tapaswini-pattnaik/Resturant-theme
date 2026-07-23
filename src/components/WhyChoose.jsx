import chef from "../assets/chef.svg";
import relax from "../assets/relax.svg";
import frndserv from "../assets/frndserv.svg";
import fingredients from "../assets/fingredients.svg";

import leftdesign from "../assets/leftdesign.svg";
import rightdesign from "../assets/rightdesign.svg";

function WhyChoose() {
  return (
    <section className="bg-[#0d1212] text-white py-20">

      <div className="text-center">

        <div className="flex justify-center items-center gap-4 mb-5">
          <img src={leftdesign} alt="" className="w-20" />
          <p className="text-[#d2b48c] uppercase tracking-[5px]">
            WHY CHOOSE US
          </p>
          <img src={rightdesign} alt="" className="w-20" />
        </div>

        <h2 className="text-5xl font-serif text-[#f4ecd8]">
          We Provide Elegant
          <br />
          Service for People
        </h2>

      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 px-6">

        <div className="text-center">
          <img src={chef} alt="" className="w-16 mx-auto mb-4" />
          <h3 className="text-3xl font-bold mb-3">Delicious Food</h3>
          <p className="text-gray-400">
            Our dishes are full of fresh, bold
            flavors that you'll love.
          </p>
        </div>

        <div className="text-center">
          <img src={relax} alt="" className="w-16 mx-auto mb-4" />
          <h3 className="text-3xl font-bold mb-3">Relaxing</h3>
          <p className="text-gray-400">
            Enjoy your meal in a cozy and
            welcoming for every occasion.
          </p>
        </div>

        <div className="text-center">
          <img src={frndserv} alt="" className="w-16 mx-auto mb-4" />
          <h3 className="text-3xl font-bold mb-3">Friendly Service</h3>
          <p className="text-gray-400">
            Dedicated to ensuring seamless
            service with available.
          </p>
        </div>

        <div className="text-center">
          <img src={fingredients} alt="" className="w-16 mx-auto mb-4" />
          <h3 className="text-3xl font-bold mb-3">Fresh Ingredients</h3>
          <p className="text-gray-400">
            We use best freshest ingredients
            to make every dish perfect.
          </p>
        </div>

      </div>

    </section>
  );
}

export default WhyChoose;