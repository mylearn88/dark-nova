import React, { useState } from "react";

// Dummy PDF test data
const MONTHLY_TESTS = {
  "Class 9": {
    April: {
      Math: [
        {
          id: 1,
          title: "Math April Test 1",
          pdfLink: "https://www.brainbooks.pk/brain-past-papers?testid=17379",
          thumbnail:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRhUlXCh7YPvKIVLmTaE89HXao3giQVZTMxw&sl",
        },
      ],
      Physics: [
        {
          id: 2,
          title: "Physics April Test 1",
          pdfLink: "https://www.brainbooks.pk/brain-past-papers?testid=17379",
          thumbnail:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRhUlXCh7YPvKIVLmTaE89HXao3giQVZTMxw&sl",
        },
      ],
      Chemistry: [],
    },
    May: { Math: [], Physics: [], Chemistry: [] },
  },
  "Class 10": {
    April: { Math: [], Physics: [], Chemistry: [] },
    May: { Math: [], Physics: [], Chemistry: [] },
  },
};

const MonthlyTest = () => {
  const classes = Object.keys(MONTHLY_TESTS);
  const months = ["April", "May", "August", "September"];

  const [selectedClass, setSelectedClass] = useState(classes[0]);
  const [selectedMonth, setSelectedMonth] = useState(months[0]);

  const subjects = Object.keys(MONTHLY_TESTS[selectedClass][selectedMonth] || {});
  const [selectedSubject, setSelectedSubject] = useState(subjects[0] || "");

  const tests =
    (MONTHLY_TESTS[selectedClass][selectedMonth][selectedSubject] || []) || [];

  return (
    <div className="min-h-screen p-6 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#FDECEC] via-[#F8D7DA] to-[#FFE1E1] animate-gradient-x -z-10"></div>

      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-[#A52A2A] drop-shadow-lg">
        Monthly Test PDFs
      </h1>

      {/* Filters */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {[{ value: selectedClass, setter: setSelectedClass, options: classes },
          { value: selectedMonth, setter: setSelectedMonth, options: months },
          { value: selectedSubject, setter: setSelectedSubject, options: subjects }].map((filter, idx) => (
          <select
            key={idx}
            value={filter.value}
            onChange={(e) => filter.setter(e.target.value)}
            className="px-5 py-2 rounded-full border border-[#F1C0C0] bg-white text-[#7A1F1F] font-semibold hover:scale-105 hover:shadow-md transition-all"
          >
            {filter.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ))}
      </div>

      {/* PDF Cards */}
      {tests.length === 0 ? (
        <p className="text-red-500 font-semibold text-center">
          No tests available for this selection.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {tests.map((test) => (
            <a
              key={test.id}
              href={test.pdfLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-3xl shadow-lg p-4 flex flex-col items-center transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group relative overflow-hidden"
            >
              <img
                src={test.thumbnail}
                alt={test.title}
                className="w-full h-48 object-cover rounded-2xl mb-4 group-hover:opacity-90 transition-opacity duration-300"
              />
              <h2 className="text-center font-semibold text-[#A52A2A] text-lg md:text-xl z-10 relative">
                {test.title}
              </h2>

              {/* Animated overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FFBABA] to-[#FF7F7F] opacity-0 group-hover:opacity-20 transition-opacity rounded-3xl pointer-events-none"></div>
            </a>
          ))}
        </div>
      )}

      {/* Extra subtle background animation with moving gradient */}
      <style>{`
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 15s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default MonthlyTest;