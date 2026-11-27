
import React from "react";
import {
  Leaf,
  Heart,
  ShieldCheck,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const About = () => {
  return (
    <div className="bg-[#F8F5ED] text-[#17291F]">

      {/* Hero Section */}
      <section className="relative min-h-[420px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1800"
          alt="Beautiful Kashmir landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#17291F]/65"></div>

        <div className="relative z-10 text-center px-6 py-24 max-w-3xl">
          <p className="text-[#D6B36A] uppercase tracking-[5px] text-sm mb-4">
            Welcome to Anmol Kesar Co.
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About Us
          </h1>

          <h2 className="text-xl md:text-2xl text-[#F1DDAE]">
            Bringing the Authentic Taste of Kashmir to Your Home
          </h2>

          <div className="w-20 h-1 bg-[#C49A45] mx-auto mt-7"></div>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <p className="text-[#B58B3D] uppercase tracking-widest text-sm font-semibold mb-3">
            Our Identity
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            A Taste of Kashmir, Delivered with Love
          </h2>

          <p className="text-gray-600 leading-8 mb-5">
            Welcome to <strong>Anmol Kesar Co.</strong>, your destination
            for premium saffron and carefully selected dry fruits.
          </p>

          <p className="text-gray-600 leading-8">
            Inspired by the natural beauty and rich traditions of
            Kashmir, we believe that quality begins with authenticity.
            Our aim is to bring the finest flavours of Kashmir closer
            to your home through products selected with care and attention.
          </p>

          <div className="flex items-center gap-3 mt-8">
            <Leaf className="text-[#C49A45]" size={30} />
            <span className="font-semibold text-[#17291F]">
              Inspired by Kashmir's Natural Heritage
            </span>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1511497584788-876760111969?w=900"
            alt="Nature and greenery"
            className="rounded-2xl shadow-xl w-full h-[420px] object-cover"
          />

          <div className="absolute -bottom-6 -left-4 md:-left-6 bg-[#17291F] text-white p-6 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-[#D6B36A]">
              Anmol Kesar Co.
            </h3>
            <p className="text-sm mt-1">A Taste of Kashmir</p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <div className="order-2 md:order-1">
            <img
              src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
              alt="Beautiful mountain landscape"
              className="rounded-2xl shadow-lg w-full h-[380px] object-cover"
            />
          </div>

          <div className="order-1 md:order-2">
            <p className="text-[#B58B3D] uppercase tracking-widest text-sm font-semibold mb-3">
              Our Story
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Rooted in the Rich Heritage of Kashmir
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              Kashmir is known around the world for its beautiful
              landscapes, rich culture, aromatic saffron and exceptional
              natural produce.
            </p>

            <p className="text-gray-600 leading-8">
              At Anmol Kesar Co., we want to share this heritage with every
              customer. What makes our business special is our connection
              with the local market and our commitment to offering quality
              products that customers can enjoy and trust.
            </p>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-14">
          <p className="text-[#B58B3D] uppercase tracking-widest text-sm font-semibold mb-3">
            Discover Our Collection
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            What We Offer
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Discover carefully selected products that bring the
            richness and flavours of Kashmir to your everyday life.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {/* Saffron */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group">
            <img
              src="https://images.unsplash.com/photo-1603903631889-b5f3ba4c0c10?w=700"
              alt="Saffron"
              className="h-52 w-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3">
                Premium Kashmiri Saffron
              </h3>
              <p className="text-gray-600 leading-7 text-sm">
                Carefully selected saffron known for its distinctive
                aroma, colour and flavour.
              </p>
            </div>
          </div>

          {/* Almonds */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group">
            <img
              src="https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=700"
              alt="Almonds and nuts"
              className="h-52 w-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3">
                Premium Dry Fruits
              </h3>
              <p className="text-gray-600 leading-7 text-sm">
                Almonds, walnuts, cashews, pistachios, raisins and
                other favourites.
              </p>
            </div>
          </div>

          {/* Quality */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
              alt="Fresh food ingredients"
              className="h-52 w-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3">
                Quality Selection
              </h3>
              <p className="text-gray-600 leading-7 text-sm">
                Products chosen with attention to freshness,
                quality and customer satisfaction.
              </p>
            </div>
          </div>

          {/* Shopping */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700"
              alt="Online shopping"
              className="h-52 w-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3">
                Convenient Shopping
              </h3>
              <p className="text-gray-600 leading-7 text-sm">
                An easy and reliable online shopping experience
                from the comfort of your home.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Our Mission */}
      <section className="bg-[#17291F] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">

          <Heart className="text-[#D6B36A] mx-auto mb-6" size={45} />

          <p className="text-[#D6B36A] uppercase tracking-widest text-sm font-semibold mb-4">
            Our Mission
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-7">
            Quality, Honesty & Customer Satisfaction
          </h2>

          <p className="text-gray-300 text-lg leading-9">
            Our mission is to make authentic Kashmiri saffron and
            quality dry fruits accessible to customers across India
            while maintaining our commitment to quality, honesty
            and customer satisfaction.
          </p>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-12">
          <p className="text-[#B58B3D] uppercase tracking-widest text-sm font-semibold mb-3">
            The Saffron Home Difference
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Why Choose Saffron Home?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">

          {[
            "A Kashmir-inspired brand",
            "Carefully selected products",
            "Focus on quality and customer satisfaction",
            "Convenient online shopping",
            "Customer-focused service",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-lg transition"
            >
              <CheckCircle2
                className="text-[#C49A45] mx-auto mb-4"
                size={35}
              />
              <p className="font-semibold text-[#17291F] leading-6">
                {item}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Our Promise */}
      <section className="bg-[#EDE7D8] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">

          <ShieldCheck className="text-[#B58B3D] mx-auto mb-6" size={48} />

          <p className="text-[#B58B3D] uppercase tracking-widest text-sm font-semibold mb-3">
            Our Promise
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-7">
            A Promise of Quality and Trust
          </h2>

          <p className="text-gray-600 leading-8 text-lg">
            At Saffron Home, every product represents our passion
            for quality and our pride in Kashmir's rich heritage.
          </p>

          <h3 className="text-xl md:text-2xl font-semibold text-[#17291F] mt-9 leading-relaxed">
            From the heart of Kashmir to your home —
            bringing nature's finest flavours to you.
          </h3>

          <p className="text-gray-600 mt-8">
            Thank you for being a part of our journey.
          </p>

          <h3 className="text-2xl font-bold text-[#B58B3D] mt-5">
            Saffron Home – A Taste of Kashmir.
          </h3>

        </div>
      </section>

      {/* Shop CTA */}
      <section className="bg-[#17291F] py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Experience the Taste of Kashmir
        </h2>

        <p className="text-gray-300 mb-8">
          Explore our collection of saffron and premium dry fruits.
        </p>

        <a
          href="/shop"
          className="inline-flex items-center gap-3 bg-[#C49A45] hover:bg-[#D6B36A] text-[#17291F] font-bold px-8 py-4 rounded-lg transition"
        >
          Explore Our Shop
          <ArrowRight size={20} />
        </a>
      </section>

    </div>
  );
};

export default About;
