// import heroImage from "../assets/hero.jpeg";

// const Hero = () => {
//   return (
//     <section className="bg-gradient-to-r from-green-50 to-yellow-50">
//       <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">

//         <div className="grid lg:grid-cols-2 gap-12 items-center">

//           {/* Left Side */}
//           <div>
//             <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
//               🌿 100% Natural & Premium Quality
//             </span>

//             <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mt-6 leading-tight">
//               Taste the
//               <span className="text-green-700"> Finest Dry Fruits </span>
//               from Kashmir
//             </h1>

//             <p className="text-gray-600 text-lg mt-6 leading-8">
//               Discover premium  saffron, almonds, walnuts, honey and
//               healthy snacks sourced directly from Kashmir.
//               Fresh, natural and delivered to your doorstep.
//             </p>

//             <div className="flex gap-4 mt-8">
//               <button className="bg-green-700 text-white px-8 py-4 rounded-xl hover:bg-green-800 transition">
//                 Shop Now
//               </button>

//               <button className="border-2 border-green-700 text-green-700 px-8 py-4 rounded-xl hover:bg-green-700 hover:text-white transition">
//                 Learn More
//               </button>
//             </div>
//           </div>

//           {/* Right Side */}
//           <div>
//             <img
//               src={heroImage}
//               alt="Hero"
//               className="rounded-3xl shadow-2xl w-full"
//             />
//           </div>

//         </div>

//       </div>
//     </section>
//   );
// };

// export default Hero;
import { Link } from "react-router-dom";
import hero from "../assets/hero.jpeg"; // add your hero image

const Hero = () => {
  return (
    <section
      className="relative h-[85vh] bg-cover bg-center"
      style={{ backgroundImage: `url(${hero})` }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative max-w-7xl mx-auto h-full flex items-center px-6">
        <div className="max-w-xl text-white">
          <p className="text-lg uppercase tracking-widest">
            100% Natural Products
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mt-4">
            Premium Kashmiri Dry Fruits & Saffron
          </h1>

          <p className="mt-6 text-lg">
            Fresh from Kashmir. Rich in taste, purity, and quality.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-8 bg-green-700 px-8 py-4 rounded-lg text-lg hover:bg-green-800 transition"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;