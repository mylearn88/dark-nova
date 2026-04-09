import React from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-[#FDF8F6] min-h-screen py-20 px-6">

      {/* HEADER */}
      <div className="text-center mb-20">
        <span className="text-[#A52A2A] font-bold uppercase text-sm tracking-widest">
          Get in Touch
        </span>

        <h1 className="text-5xl font-extrabold mt-4 mb-6 text-[#7A1F1F]">
          Contact <span className="text-[#A52A2A]">Takhleeq</span>
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto">
          Have questions about our books or services?
          Our team is always ready to help you.
        </p>
      </div>

      {/* MAIN GRID */}
      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">

        {/* LEFT INFO SECTION */}
        <div className="space-y-8">

          {/* EMAIL */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-[#f1dada] hover:shadow-xl transition-all">
            <div className="flex items-center gap-4 mb-4 text-[#A52A2A] text-xl">
              <FaEnvelope />
              <h3 className="font-bold text-[#7A1F1F]">Email</h3>
            </div>
            <p className="text-gray-600">
              danishqureshi2k1@gmail.com
            </p>
          </div>

          {/* PHONE */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-[#f1dada] hover:shadow-xl transition-all">
            <div className="flex items-center gap-4 mb-4 text-[#A52A2A] text-xl">
              <FaPhone />
              <h3 className="font-bold text-[#7A1F1F]">Phone</h3>
            </div>
            <p className="text-gray-600">+92 309 7404545</p>
            <p className="text-gray-600">042 37352020</p>
          </div>

          {/* ADDRESS */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-[#f1dada] hover:shadow-xl transition-all">
            <div className="flex items-center gap-4 mb-4 text-[#A52A2A] text-xl">
              <FaMapMarkerAlt />
              <h3 className="font-bold text-[#7A1F1F]">Address</h3>
            </div>
            <p className="text-gray-600">
              Takhleeq Mall, Lahore, Pakistan
            </p>
          </div>

        </div>

        {/* RIGHT FORM + MAP */}
        <div className="md:col-span-2 bg-white p-10 rounded-3xl shadow-xl border border-[#f1dada]">

          {/* FORM */}
          <form className="space-y-6 mb-10">

            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="First Name"
                className="w-full px-5 py-4 rounded-xl border border-[#e6caca] focus:border-[#A52A2A] focus:ring-1 focus:ring-[#A52A2A] outline-none transition-all"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="w-full px-5 py-4 rounded-xl border border-[#e6caca] focus:border-[#A52A2A] focus:ring-1 focus:ring-[#A52A2A] outline-none transition-all"
              />
            </div>

            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-5 py-4 rounded-xl border border-[#e6caca] focus:border-[#A52A2A] focus:ring-1 focus:ring-[#A52A2A] outline-none transition-all"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full px-5 py-4 rounded-xl border border-[#e6caca] focus:border-[#A52A2A] focus:ring-1 focus:ring-[#A52A2A] outline-none transition-all"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#7A1F1F] to-[#A52A2A] text-white py-4 rounded-xl font-bold hover:opacity-90 transition-all shadow-md"
            >
              Send Message
            </button>

          </form>

          {/* MAP */}
          <div className="w-full h-72 rounded-2xl overflow-hidden border border-[#e6caca]">
            <iframe
              title="Takhleeq Mall Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3399.191174763921!2d74.30646737540816!3d31.573804974189596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39191d419d4b8fab%3A0x32703c2b15453cbd!2sTakhleeq%20Mall!5e0!3m2!1sen!2s!4v1767870797134!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;