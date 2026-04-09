import { link } from "framer-motion/client";
import React, { useEffect, useState } from "react";
import { HiRefresh } from "react-icons/hi";
import { Link } from "react-router-dom";

const Home = () => {
  const [books, setBooks] = useState(0);
  const [users, setUsers] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBooks((prev) => (prev < 10000 ? prev + 200 : 10000));
      setUsers((prev) => (prev < 5000 ? prev + 100 : 5000));
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#FFF5F5] text-gray-800 overflow-hidden">

      {/* HERO */}
      <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FDECEC] via-white to-[#F8D7DA] px-6">

        <div className="relative z-10 text-center max-w-5xl">
          <h1 className="text-6xl md:text-7xl font-extrabold leading-tight mb-6">
            Welcome to <span className="text-[#A52A2A]">Takhleeq</span>
          </h1>

          <p className="text-gray-600 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            A premium digital bookstore inspired by creativity,
            knowledge and innovation.
          </p>

          <div className="flex justify-center gap-6 flex-wrap">
            <Link
              to="/books"
              className="px-10 py-4 bg-[#A52A2A] text-white rounded-full font-bold hover:bg-[#C14444] hover:scale-110 transition-all shadow-xl"
            >
              Browse Books
            </Link>

            <button className="px-10 py-4 border-2 border-[#A52A2A] text-[#A52A2A] rounded-full font-bold hover:bg-[#A52A2A] hover:text-white transition-all">
              Featured Collection
            </button>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

          {[
            { icon: "📚", title: "Massive Library", desc: "Thousands of quality books available." },
            { icon: "⚡", title: "Instant Download", desc: "Get PDFs instantly after checkout." },
            { icon: "🔒", title: "Secure Payment", desc: "Safe and encrypted transactions." }
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white border border-[#F1C0C0] p-12 rounded-3xl hover:scale-105 transition-all shadow-lg text-center"
            >
              <div className="text-6xl mb-6">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-4 text-[#A52A2A]">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* STATS */}
      <div className="py-28 bg-gradient-to-r from-[#A52A2A] to-[#C14444] text-white text-center">
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          <div>
            <h2 className="text-6xl font-extrabold">{books}+</h2>
            <p className="text-xl mt-3">Books Available</p>
          </div>

          <div>
            <h2 className="text-6xl font-extrabold">{users}+</h2>
            <p className="text-xl mt-3">Happy Readers</p>
          </div>

          <div>
            <h2 className="text-6xl font-extrabold">100%</h2>
            <p className="text-xl mt-3">Secure Checkout</p>
          </div>

        </div>
      </div>

      {/* CATEGORIES */}
      <div className="py-32 px-6 bg-[#FFF0F0]">
        <h2 className="text-4xl font-bold text-center mb-20 text-[#A52A2A]">
          Popular Categories
        </h2>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {["Exam Point", "Practice Test", "Mock Test", "Model Paper"].map((cat, i) => (
            <div
              key={i}
              className="bg-white p-10 rounded-2xl border border-[#F1C0C0] hover:bg-[#A52A2A] hover:text-white transition-all text-center cursor-pointer shadow-md"
            >
              <h3 className="text-2xl font-bold">{cat}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* FINAL CTA */}
      <div className="py-32 text-center bg-gradient-to-br from-[#FDECEC] to-[#F8D7DA]">
        <h2 className="text-5xl font-extrabold mb-8 text-[#A52A2A]">
          Start Your Reading Journey Today
        </h2>

        <Link
          to="/books"
          className="px-14 py-5 bg-[#A52A2A] text-white rounded-full font-bold text-xl hover:bg-[#C14444] hover:scale-110 transition-all shadow-xl"
        >
          Explore Now
        </Link>
      </div>

    </div>
  );
};

export default Home;