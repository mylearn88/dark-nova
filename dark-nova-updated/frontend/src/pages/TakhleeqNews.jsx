import React, { useState } from "react";
import Thumbnail from "../assets/Thumbnail.png";
import NewsImg from "../assets/news.png";
import News3Img from "../assets/news3.png";
import PEFImg from "../assets/PEF.png";

export default function TakhleeqNews() {
  const [activeTab, setActiveTab] = useState("notifications");

  const videos = [
    {
      title: "Takhleeq Event Highlights",
      videoLink: "https://youtu.be/QPEC70n5NWg?si=UwVy_MJpH-QxjjRh",
      thumbnail: News3Img,
    },
    {
      title: "Annual Book Fair Video",
      videoLink: "https://youtu.be/DynQIpAIKBk?si=H73S-D_F-YtUz1Mv",
      thumbnail: News3Img,
    },
    {
      title: "Annual Book Fair Video",
      videoLink:
        "https://drive.google.com/file/d/1s7LTQqg-OxVBK2s55U6vs6S287iulN6k/view?usp=sharing",
      thumbnail: News3Img,
    },
    {
      title: "Annual Book Fair Video",
      videoLink:
        "https://drive.google.com/file/d/1JPAczkKUXOXp8SAClzxRyjXPK_tj4rr4/view?usp=sharing",
      thumbnail: News3Img,
    },
    {
      title: "Important PEF Announcement",
      videoLink: "https://youtu.be/k_CvYfExmxA?si=tN3_2grFpNV8zDCU",
      thumbnail: PEFImg,
    },
  ];

  return (
    <div className="min-h-screen py-16 px-6 bg-[#FFF5F5] text-gray-800">
      
      {/* HEADER */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Takhleeq <span className="text-[#A52A2A]">News</span>
        </h1>
        <p className="text-gray-600 mt-3">
          Latest updates, announcements and events
        </p>
      </div>

      {/* TABS */}
      <div className="flex justify-center gap-4 mb-10">
        {["notifications", "events", "videos"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              activeTab === tab
                ? "bg-gradient-to-r from-[#A52A2A] to-[#C14444] text-white shadow-lg"
                : "bg-white border border-[#F1C0C0] text-gray-700 hover:bg-[#FDEAEA]"
            }`}
          >
            {tab === "notifications"
              ? "News"
              : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* CONTENT BOX */}
      <div className="bg-white/70 backdrop-blur-xl border border-[#F1C0C0] p-8 rounded-3xl shadow-lg max-w-6xl mx-auto">

        {/* NEWS */}
        {activeTab === "notifications" && (
          <div className="space-y-6">
            <div className="flex gap-6 items-start">
              <img
                src={NewsImg}
                alt="News 1"
                className="w-48 h-36 object-cover rounded-2xl shadow"
              />
              <div>
                <a
                  href="https://takhleeq.com/notification1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A52A2A] underline text-xl font-semibold"
                >
                  New Admission Notification
                </a>
                <p className="text-gray-600 mt-2">
                  Important admission updates for students and institutions.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* EVENTS */}
        {activeTab === "events" && (
          <ul className="space-y-4 text-lg">
            <li className="p-4 bg-[#FDEAEA] rounded-xl">
              📚 Annual Book Fair – Lahore
            </li>
            <li className="p-4 bg-[#FDEAEA] rounded-xl">
              🎓 Teacher Training Workshop
            </li>
          </ul>
        )}

        {/* VIDEOS */}
        {activeTab === "videos" && (
          <div className="flex flex-wrap justify-center gap-8">
            {videos.map((video, index) => (
              <a
                key={index}
                href={video.videoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition"
                style={{ width: "360px", height: "250px" }}
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />

                {/* Maroon Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#7A1F1F]/80 via-black/20 to-transparent"></div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-[#A52A2A]/80 p-4 rounded-full group-hover:scale-110 transition">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-10 w-10 text-white ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                <div className="absolute bottom-0 w-full p-3 text-white text-sm font-semibold bg-black/40">
                  {video.title}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}