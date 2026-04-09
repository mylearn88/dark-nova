import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const TESTS = [
  { name: "May Test", slug: "may" },
  { name: "September Test", slug: "september" },
  { name: "December Test", slug: "december" },
  { name: "Annual Test", slug: "annual" },
];

export default function InternalTest() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-6 bg-[#FDF8F6] text-gray-800">
      
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-[#A52A2A]">
        Internal Tests
      </h1>

      {/* Test Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {TESTS.map((test) => (
          <div
            key={test.slug}
            onClick={() => navigate(`/internal-test/${test.slug}`)}
            className="bg-white p-6 rounded-3xl shadow-lg border border-[#F1C0C0] hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <h2 className="text-xl font-bold mb-4 text-[#7A1F1F]">
              {test.name}
            </h2>

            <p className="inline-flex items-center font-semibold text-[#A52A2A]">
              View Details
              <FaArrowRight className="ml-2" />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}