
const Footer = () => {
  return (
    <footer className="bg-[#17291f] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-[#d6b36a]">
          Anmol Kesar Co.
        </h2>

        <p className="mt-4 text-gray-300">
          Bringing the authentic taste of Kashmir to your home.
        </p>

        <div className="mt-6 flex justify-center gap-6">
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact</a>
        </div>

        <hr className="my-8 border-white/20" />

        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Anmol Kesar Co. All Rights Reserved.
        </p>
        <p className="text-sm text-gray-400 mt-2">
          Crafted with ❤️ in Kashmir
        </p>
      </div>
    </footer>
  );
};

export default Footer;
