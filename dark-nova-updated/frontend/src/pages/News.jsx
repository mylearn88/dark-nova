import React from "react";
import { useNavigate } from "react-router-dom";

export default function News() {
  const navigate = useNavigate();

  const newsSections = [
    {
      title: "PEF News",
      color: "text-black-600 dark:text-black-400",
      route: "/news/pef",
      description: "View PEF notifications, events, and videos.",
      link: "https://www.pef.edu.pk/More/News_Gallery",
    },
    {
      title: "SED News",
      color: "text-black-600 dark:text-black-400",
      route: "/news/sed",
      description: "View SED notifications, events, and videos.",
      link: "https://punjab.gov.pk/",
    },
    {
      title: "Takhleeq News",
      color: "text-black-600 dark:text-black-400",
      route: "/news/takhleeq",
      description: "View Takhleeq updates, events, and videos.",
      link: "/news/takhleeq",
    },
  ];

  return (
    <div className="min-h-screen p-6 bg-[#FDF8F6] dark:bg-slate-900 text-gray-800 dark:text-gray-100">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-[#A52A2A]">
        Latest News
      </h1>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {newsSections.map((item, index) => (
          <div
            key={index}
            onClick={() => navigate(item.route)}
            className="cursor-pointer bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all hover:scale-105 border border-[#F1C0C0] flex flex-col justify-between"
          >
            <h2 className={`text-2xl font-bold mb-4 ${item.color}`}>
              {item.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{item.description}</p>
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-block text-[#A52A2A] dark:text-[#FDECEC] font-semibold hover:underline"
              onClick={(e) => e.stopPropagation()}
            >
              Open Notification Link
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}