import React, { useState } from "react";

export default function PastPapers() {
  const [selectedClass, setSelectedClass] = useState("9");
  const [selectedSubject, setSelectedSubject] = useState("Math");
  const [selectedYear, setSelectedYear] = useState("2025-26");
  const [selectedBoard, setSelectedBoard] = useState("BISE Lahore");

  const allYears = ["2025-26", "2026-27", "2027-28", "2028-29"];
  const punjabBoards = [
    "BISE Lahore",
    "BISE Gujranwala",
    "BISE Multan",
    "BISE Rawalpindi",
    "BISE Sargodha",
    "BISE Bahawalpur",
    "BISE Faisalabad",
    "BISE DG Khan",
    "BISE Federal",
  ];

  const pastPapersData = {
    9: { Math: {}, Physics: {} },
    10: { Math: {}, Chemistry: {} },
    11: { Math: {}, Physics: {}, Chemistry: {} },
    12: { Math: {}, Physics: {}, Chemistry: {}, English: {} },
  };

  const subjects = Object.keys(pastPapersData[selectedClass]);
  const pdfLink = ""; // currently no PDF

  return (
    <div className="min-h-screen p-6 bg-[#FDF8F6] text-gray-800">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-[#A52A2A]">
        Past Papers
      </h1>

      {/* Class Tabs */}
      <div className="flex justify-center gap-3 mb-6 flex-wrap">
        {["9", "10", "11", "12"].map((cls) => (
          <button
            key={cls}
            onClick={() => {
              setSelectedClass(cls);
              setSelectedSubject(Object.keys(pastPapersData[cls])[0]);
              setSelectedBoard("BISE Lahore");
              setSelectedYear("2025-26");
            }}
            className={`px-5 py-2 rounded-full font-semibold transition-all ${
              selectedClass === cls
                ? "bg-gradient-to-r from-[#7A1F1F] to-[#A52A2A] text-white shadow-lg"
                : "bg-white border border-[#F1C0C0] text-[#7A1F1F] hover:scale-105"
            }`}
          >
            Class {cls}
          </button>
        ))}
      </div>

      {/* Subject Tabs */}
      <div className="flex justify-center gap-3 mb-6 flex-wrap">
        {subjects.map((subj) => (
          <button
            key={subj}
            onClick={() => setSelectedSubject(subj)}
            className={`px-5 py-2 rounded-full font-medium transition-all ${
              selectedSubject === subj
                ? "bg-[#A52A2A] text-white shadow-lg"
                : "bg-white border border-[#F1C0C0] text-[#7A1F1F] hover:scale-105"
            }`}
          >
            {subj}
          </button>
        ))}
      </div>

      {/* Board & Year */}
      <div className="flex justify-center gap-4 mb-8 flex-wrap">
        <select
          value={selectedBoard}
          onChange={(e) => setSelectedBoard(e.target.value)}
          className="px-4 py-2 rounded-lg border border-[#F1C0C0] bg-white text-[#7A1F1F] font-medium hover:scale-105 transition-all"
        >
          {punjabBoards.map((board) => (
            <option key={board} value={board}>
              {board}
            </option>
          ))}
        </select>

        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="px-4 py-2 rounded-lg border border-[#F1C0C0] bg-white text-[#7A1F1F] font-medium hover:scale-105 transition-all"
        >
          {allYears.map((yr) => (
            <option key={yr} value={yr}>
              {yr}
            </option>
          ))}
        </select>
      </div>

      {/* Result Card */}
      <div className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-lg border border-[#F1C0C0] text-center">
        {pdfLink ? (
          <a
            href={pdfLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-[#7A1F1F] to-[#A52A2A] text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:opacity-90 transition-all"
          >
            Download Class {selectedClass} {selectedSubject} ({selectedBoard}) {selectedYear}
          </a>
        ) : (
          <p className="text-red-500 font-semibold text-lg">
            Paper not available
          </p>
        )}
      </div>
    </div>
  );
}