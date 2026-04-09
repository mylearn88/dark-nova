import React, { useState } from "react";

// Mock test data
const MOCK_TESTS = {
  "Class 9": {
    Math: Array.from({ length: 10 }, (_, i) => ({
      id: i,
      title: `Math Mock Test ${i + 1}`,
      pdfLink: "https://www.brainbooks.pk/brain-past-papers?testid=17379",
      thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRhUlXCh7YPvKIVLmTaE89HXao3giQVZTMxw&sl",
    })),
  },
  "Class 10": {
    Math: Array.from({ length: 10 }, (_, i) => ({
      id: i,
      title: `Math Mock Test ${i + 1}`,
      pdfLink: "https://www.brainbooks.pk/brain-past-papers?testid=17379",
      thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRhUlXCh7YPvKIVLmTaE89HXao3giQVZTMxw&sl",
    })),
  },
};

const MockTest = () => {
  const classes = Object.keys(MOCK_TESTS);
  const subjects = Object.keys(MOCK_TESTS[classes[0]]);

  const [selectedClass, setSelectedClass] = useState(classes[0]);
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);

  const tests = MOCK_TESTS[selectedClass][selectedSubject];

  return (
    <div className="min-h-screen p-6 bg-[#FDF8F6] text-gray-800">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-[#A52A2A]">
        Mock Test PDFs
      </h1>

      {/* Filters */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        <select
          value={selectedClass}
          onChange={(e) => {
            const cls = e.target.value;
            setSelectedClass(cls);
            setSelectedSubject(Object.keys(MOCK_TESTS[cls])[0]);
          }}
          className="px-5 py-2 rounded-full border border-[#F1C0C0] bg-white text-[#7A1F1F] font-semibold hover:scale-105 transition-all"
        >
          {classes.map((cls) => (
            <option key={cls} value={cls}>
              {cls}
            </option>
          ))}
        </select>

        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="px-5 py-2 rounded-full border border-[#F1C0C0] bg-white text-[#7A1F1F] font-semibold hover:scale-105 transition-all"
        >
          {Object.keys(MOCK_TESTS[selectedClass]).map((subj) => (
            <option key={subj} value={subj}>
              {subj}
            </option>
          ))}
        </select>
      </div>

      {/* Test Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tests.map((test) => (
          <a
            key={test.id}
            href={test.pdfLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg p-4 flex flex-col items-center hover:scale-105 hover:shadow-2xl transition-all duration-300"
          >
            <img
              src={test.thumbnail}
              alt={test.title}
              className="rounded-2xl w-full h-48 object-cover mb-4 hover:opacity-90 transition-opacity"
            />
            <h2 className="text-center font-semibold text-[#A52A2A] text-lg md:text-xl">
              {test.title}
            </h2>
          </a>
        ))}
      </div>
    </div>
  );
};

export default MockTest;