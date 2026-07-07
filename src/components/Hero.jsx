import heroImage from "../assets/hero.jpeg";

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-green-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>
            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
              🌿 100% Natural & Premium Quality
            </span>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mt-6 leading-tight">
              Taste the
              <span className="text-green-700"> Finest Dry Fruits </span>
              from Kashmir
            </h1>

            <p className="text-gray-600 text-lg mt-6 leading-8">
              Discover premium  saffron, almonds, walnuts, honey and
              healthy snacks sourced directly from Kashmir.
              Fresh, natural and delivered to your doorstep.
            </p>

            <div className="flex gap-4 mt-8">
              <button className="bg-green-700 text-white px-8 py-4 rounded-xl hover:bg-green-800 transition">
                Shop Now
              </button>

              <button className="border-2 border-green-700 text-green-700 px-8 py-4 rounded-xl hover:bg-green-700 hover:text-white transition">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div>
            <img
              src={heroImage}
              alt="Hero"
              className="rounded-3xl shadow-2xl w-full"
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;