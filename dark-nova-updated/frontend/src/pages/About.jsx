import React from "react";
import { useNavigate } from "react-router-dom";
import newBook from "../assets/new book.jpg";

const chiefImg = "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&q=80&w=400";
const team1 = "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&q=80&w=200";
const team2 = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200";
const team3 = "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=200";
const team4 = "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=200";

const About = () => {
  const navigate = useNavigate();

  const teamMembers = [
    { name: "Aisha Khan", role: "Editor-in-Chief", img: team1 },
    { name: "Bilal Ahmed", role: "Production Manager", img: team2 },
    { name: "Maria Noor", role: "Marketing Lead", img: team3 },
    { name: "Omar Rizvi", role: "Design Lead", img: team4 },
  ];

  return (
    <div className="relative bg-[#FDF8F6] text-gray-800 overflow-hidden">

      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="w-full h-full bg-gradient-to-r from-[#FDECEC] via-[#F8D7DA] to-[#FFF5F5] animate-gradient-x opacity-20"></div>
      </div>

      {/* Hero */}
      <div className="relative text-center py-24 px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-[#A52A2A]">
          Welcome to TAKHLEEQ PUBLICATION
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-600 leading-relaxed">
          Founded in 1999, TAKHLEEQ PUBLICATION started with a mission to make books accessible,
          magical, and inspiring for every reader.
        </p>
      </div>

      {/* CEO Message */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 py-20 px-6">
        <div className="md:w-1/2">
          <img
            src={newBook}
            alt="CEO"
            className="rounded-3xl shadow-2xl w-full object-cover h-[420px] hover:scale-105 transition-transform"
          />
        </div>
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#A52A2A]">CEO Message</h2>
          <p className="leading-relaxed mb-4 text-gray-600 text-lg">
            “As the CEO of TAKHLEEQ PUBLICATION, I am dedicated to bringing the joy of reading
            to every learner. We strive to provide resources that inspire imagination,
            creativity, and knowledge across all ages.”
          </p>
          <p className="font-semibold text-[#7A1F1F] text-lg">— Ashraf, CEO</p>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="max-w-6xl mx-auto py-20 px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#A52A2A] mb-4">Our Vision</h2>
            <p className="text-gray-600 mb-8 text-lg">
              To become the leading platform connecting readers to stories that shape minds
              and inspire generations worldwide.
            </p>

            <h2 className="text-3xl font-bold text-[#A52A2A] mb-4">Our Mission</h2>
            <p className="text-gray-600 text-lg">
              To provide easy access to curated content, foster a community of passionate
              readers, and nurture a love for learning.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-[#A52A2A] rounded-3xl rotate-3 opacity-10"></div>
            <img
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800"
              alt="Vision"
              className="relative rounded-3xl shadow-xl w-full h-[420px] object-cover hover:scale-105 transition-transform"
            />
          </div>
        </div>
      </div>

      {/* Chief Executive */}
      <div className="max-w-6xl mx-auto py-20 px-6 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <img
            src={chiefImg}
            alt="Chief Executive"
            className="rounded-3xl shadow-2xl w-full object-cover h-[420px] hover:scale-105 transition-transform"
          />
        </div>
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#A52A2A]">Chief Executive</h2>
          <p className="leading-relaxed mb-4 text-gray-600 text-lg">
            Our Chief Executive ensures innovation and excellence in educational resources,
            guiding the team with vision and integrity.
          </p>
          <p className="font-semibold text-[#7A1F1F] text-lg">— Sarah Khan</p>
        </div>
      </div>

      {/* Team */}
      <div className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#A52A2A]">
          Our Team
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {teamMembers.map((member, i) => (
            <div key={i} className="text-center bg-white p-6 rounded-3xl shadow-lg border border-[#F1C0C0] hover:scale-105 transition-transform duration-300">
              <img
                src={member.img}
                alt={member.name}
                className="rounded-2xl w-full h-[200px] object-cover mb-4 hover:scale-105 transition-transform"
              />
              <h3 className="font-semibold text-[#A52A2A] text-lg">{member.name}</h3>
              <p className="text-gray-600 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Values */}
      <div className="max-w-6xl mx-auto py-20 px-6 bg-white rounded-3xl shadow-inner">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#A52A2A]">
          Our Values
        </h2>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          {["Integrity", "Innovation", "Community"].map((value, i) => (
            <div key={i} className="p-6 bg-[#FDF8F6] rounded-3xl shadow-md border border-[#F1C0C0] hover:scale-105 transition-transform">
              <h3 className="font-bold text-xl text-[#A52A2A] mb-2">{value}</h3>
              <p className="text-gray-600">
                We are committed to excellence, creativity, and strong reader relationships.
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#A52A2A]">
          Join Our Journey
        </h2>

        <button
          onClick={() => navigate("/books")}
          className="bg-gradient-to-r from-[#7A1F1F] to-[#A52A2A] text-white font-semibold px-10 py-4 rounded-full hover:opacity-90 shadow-lg transition-all"
        >
          Explore Books
        </button>
      </div>

      {/* Tailwind animation */}
      <style>
        {`
          @keyframes gradient-x {
            0%,100% {background-position: 0% 50%;}
            50% {background-position: 100% 50%;}
          }
          .animate-gradient-x {
            background-size: 200% 200%;
            animation: gradient-x 15s ease infinite;
          }
        `}
      </style>

    </div>
  );
};

export default About;