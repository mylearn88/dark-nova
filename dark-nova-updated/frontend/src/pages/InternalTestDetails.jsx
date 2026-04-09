// InternalTestDetail.jsx
import React, { useState } from "react";
import { useParams } from "react-router-dom";

const testData = {
  "Class 9": {
    Math: [{ title: "Math 1", pdf: "#" }, { title: "Math 2", pdf: "#" }],
    English: [{ title: "English 1", pdf: "#" }],
  },
  "Class 10": {
    Math: [{ title: "Math 1", pdf: "#" }],
    Science: [{ title: "Science 1", pdf: "#" }],
  },
};

const InternalTestDetail = () => {
  const { testId } = useParams();
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");

  const classes = Object.keys(testData);
  const subjects = selectedClass ? Object.keys(testData[selectedClass]) : [];

  // PDFs for a single subject (when selected) or all PDFs in the class
  const subjectPdfs = selectedClass && selectedSubject ? testData[selectedClass][selectedSubject] : [];
  const allPdfs = selectedClass
    ? Object.entries(testData[selectedClass]).flatMap(([sub, items]) =>
        items.map((item) => ({ ...item, subject: sub }))
      )
    : [];

  const itemsToRender = selectedSubject ? subjectPdfs : allPdfs;

  return (
    <div className="min-h-screen p-6 bg-gray-50 dark:bg-slate-900">
      <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">{testId} Test Details</h1>

      <div className="mb-4">
        <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">Select Class</label>
        <select
          value={selectedClass}
          onChange={(e) => { setSelectedClass(e.target.value); setSelectedSubject(""); }}
          className="border rounded px-3 py-2 w-full max-w-xs bg-white dark:bg-slate-800 text-gray-800 dark:text-white"
        >
          <option value="">--Select Class--</option>
          {classes.map((cls) => (
            <option key={cls} value={cls}>{cls}</option>
          ))}
        </select>
      </div>

      {selectedClass && (
        <>
          <div className="mb-6">
            <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">Filter by Subject (optional)</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="border rounded px-3 py-2 w-full max-w-xs bg-white dark:bg-slate-800 text-gray-800 dark:text-white"
            >
              <option value="">All Subjects</option>
              {subjects.map((sub) => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>

          {itemsToRender.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-300">No PDFs available for the selected options.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {itemsToRender.map((pdf, i) => (
                <div key={i} className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow hover:shadow-lg transition">
                  <h3 className="font-semibold text-gray-800 dark:text-white mb-2">{pdf.title}</h3>
                  {pdf.subject && <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{pdf.subject}</p>}
                  <a
                    href={pdf.pdf}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
                  >
                    Open PDF
                  </a>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default InternalTestDetail;
