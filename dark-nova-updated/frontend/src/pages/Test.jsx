import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";

// Dummy test data with sub-tests
const TESTS = {
  "INTERNAL Test": [
    { id: 1, title: "May Test", date: "2025-05-10", link: "#" },
    { id: 2, title: "September Test", date: "2025-09-15", link: "#" },
    { id: 3, title: "December Test", date: "2025-12-10", link: "#" },
  
  ],
  "MONTHLY Test": [
    { id: 5, title: "Monthly Math Test", date: "2025-10-10", link: "#" },
    { id: 6, title: "Monthly Physics Test", date: "2025-10-12", link: "#" },
  ],
  "MOCK Test": [
    { id: 7, title: "Mock Math Test", date: "2025-12-10", link: "#" },
    { id: 8, title: "Mock Chemistry Test", date: "2025-12-12", link: "#" },
  ],
 
};

const Test = () => {
  // Default to first main test type
  const mainTestKeys = Object.keys(TESTS);
  const [selectedMainTest, setSelectedMainTest] = useState(mainTestKeys[0]);
  const [selectedSubTest, setSelectedSubTest] = useState(TESTS[mainTestKeys[0]][0].id);

  // Get current sub-tests for selected main test
  const currentSubTests = TESTS[selectedMainTest];

  return (
    <div className="min-h-screen p-6 bg-gray-50 dark:bg-slate-900 text-gray-800 dark:text-gray-100">
      <h1 className="text-3xl font-bold text-center mb-6">Test Page</h1>

      {/* Main Tabs */}
      <div className="flex justify-center gap-4 mb-6 flex-wrap">
        {mainTestKeys.map((testName) => (
          <button
            key={testName}
            onClick={() => {
              setSelectedMainTest(testName);
              setSelectedSubTest(TESTS[testName][0].id); // reset sub-test to first
            }}
            className={`px-6 py-2 rounded font-medium transition-colors ${
              selectedMainTest === testName
                ? "bg-blue-600 text-white"
                : "bg-gray-200 dark:bg-slate-700"
            }`}
          >
            {testName}
          </button>
        ))}
      </div>

      {/* Sub-Test Dropdown */}
      <div className="flex justify-center mb-8">
        <select
          value={selectedSubTest}
          onChange={(e) => setSelectedSubTest(parseInt(e.target.value))}
          className="px-4 py-2 rounded bg-white dark:bg-slate-800 dark:text-white border"
        >
          {currentSubTests.map((sub) => (
            <option key={sub.id} value={sub.id}>
              {sub.title}
            </option>
          ))}
        </select>
      </div>

      {/* Render Selected Sub-Test Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {currentSubTests
          .filter((t) => t.id === selectedSubTest)
          .map((test) => (
            <div
              key={test.id}
              className="bg-white dark:bg-slate-800 p-6 rounded shadow hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-bold mb-2">{test.title}</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Date: {test.date}
              </p>
              <a
                href={test.link}
                className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                Start Test <FaArrowRight className="ml-2" />
              </a>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Test;
