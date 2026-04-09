import React, { useState, useEffect } from "react";

// Sample structured quiz data
const QUIZ_DATA = {
  "Class 9": {
    Math: {
      Algebra: [
        {
          id: 1,
          question: "Solve: 2x + 3 = 7",
          options: ["1", "2", "3", "4"],
          answer: "2",
          pdfLink: "https://example.com/algebra1.pdf",
        },
        {
          id: 2,
          question: "Factorize: x^2 + 5x + 6",
          options: ["(x+2)(x+3)", "(x+1)(x+6)", "(x+3)(x+4)", "(x+2)(x+2)"],
          answer: "(x+2)(x+3)",
        },
      ],
      Geometry: [
        {
          id: 3,
          question: "Sum of angles in a triangle?",
          options: ["90°", "180°", "360°", "270°"],
          answer: "180°",
        },
      ],
    },
    Science: {
      Physics: [
        {
          id: 4,
          question: "Unit of force?",
          options: ["Newton", "Joule", "Watt", "Pascal"],
          answer: "Newton",
        },
      ],
    },
  },
  "Class 10": {
    Math: {
      Algebra: [
        {
          id: 5,
          question: "Solve: x^2 - 5x + 6 = 0",
          options: ["2,3", "1,6", "3,4", "2,4"],
          answer: "2,3",
        },
      ],
    },
  },
};

const QUESTION_TIME = 30;

const StructuredQuizPage = () => {
  const classes = Object.keys(QUIZ_DATA);
  const [step, setStep] = useState(1); // Step 1: select class
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedChapter, setSelectedChapter] = useState("");
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);

  // Timer effect
  useEffect(() => {
    if (showScore || questions.length === 0) return;
    if (timeLeft === 0) return handleNext();
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  const handleNext = () => {
    if (selectedOption === questions[currentQ].answer) setScore(score + 1);
    setSelectedOption("");
    setTimeLeft(QUESTION_TIME);

    if (currentQ + 1 < questions.length) setCurrentQ(currentQ + 1);
    else setShowScore(true);
  };

  const handlePrev = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
      setSelectedOption("");
      setTimeLeft(QUESTION_TIME);
    }
  };

  const handleRestart = () => {
    setStep(1);
    setSelectedClass("");
    setSelectedSubject("");
    setSelectedChapter("");
    setQuestions([]);
    setCurrentQ(0);
    setScore(0);
    setShowScore(false);
    setSelectedOption("");
    setTimeLeft(QUESTION_TIME);
  };

  const startQuiz = () => {
    setQuestions(QUIZ_DATA[selectedClass][selectedSubject][selectedChapter]);
    setStep(4);
  };

  if (step === 1) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow text-center">
          <h1 className="text-2xl font-bold mb-4">Select Class</h1>
          {classes.map((cls) => (
            <button
              key={cls}
              onClick={() => {
                setSelectedClass(cls);
                setStep(2);
              }}
              className="px-4 py-2 m-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              {cls}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (step === 2) {
    const subjects = Object.keys(QUIZ_DATA[selectedClass]);
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow text-center">
          <h1 className="text-2xl font-bold mb-4">Select Subject</h1>
          {subjects.map((subj) => (
            <button
              key={subj}
              onClick={() => {
                setSelectedSubject(subj);
                setStep(3);
              }}
              className="px-4 py-2 m-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              {subj}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (step === 3) {
    const chapters = Object.keys(QUIZ_DATA[selectedClass][selectedSubject]);
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow text-center">
          <h1 className="text-2xl font-bold mb-4">Select Chapter</h1>
          {chapters.map((chap) => (
            <button
              key={chap}
              onClick={() => {
                setSelectedChapter(chap);
                startQuiz();
              }}
              className="px-4 py-2 m-2 bg-purple-600 text-white rounded hover:bg-purple-700"
            >
              {chap}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Step 4: Quiz
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-800 dark:text-gray-100 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-4 text-center">
          {selectedClass} - {selectedSubject} - {selectedChapter}
        </h1>

        {showScore ? (
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-4">
              You scored {score} out of {questions.length}
            </h2>
            <button
              onClick={handleRestart}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Restart Quiz
            </button>
          </div>
        ) : (
          <>
            <div className="text-right mb-2 font-semibold">
              Time Left: {timeLeft}s
            </div>
            <div className="mb-4">
              <h2 className="text-lg font-semibold">
                Question {currentQ + 1} of {questions.length}
              </h2>
              <p className="mt-2">{questions[currentQ].question}</p>
            </div>
            <div className="flex flex-col gap-3 mb-4">
              {questions[currentQ].options.map((option) => {
                const isCorrect = option === questions[currentQ].answer;
                const isSelected = option === selectedOption;
                let bgClass =
                  "bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 hover:bg-gray-100 dark:hover:bg-slate-600";

                if (selectedOption) {
                  if (isSelected && isCorrect)
                    bgClass = "bg-green-600 text-white border-green-600";
                  else if (isSelected && !isCorrect)
                    bgClass = "bg-red-600 text-white border-red-600";
                  else if (isCorrect)
                    bgClass = "bg-green-500 text-white border-green-500";
                } else if (isSelected) {
                  bgClass = "bg-blue-600 text-white border-blue-600";
                }

                return (
                  <button
                    key={option}
                    onClick={() => setSelectedOption(option)}
                    disabled={!!selectedOption}
                    className={`px-4 py-2 rounded border text-left w-full transition ${bgClass}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {questions[currentQ].pdfLink && (
              <div className="mb-4 text-center">
                <a
                  href={questions[currentQ].pdfLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
                >
                  View PDF
                </a>
              </div>
            )}

            <div className="flex justify-between">
              <button
                onClick={handlePrev}
                disabled={currentQ === 0}
                className={`px-4 py-2 rounded ${
                  currentQ === 0
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-gray-600 text-white hover:bg-gray-700 transition"
                }`}
              >
                Previous
              </button>
              <button
                onClick={handleNext}
                disabled={!selectedOption}
                className={`px-4 py-2 rounded ${
                  !selectedOption
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700 transition"
                }`}
              >
                {currentQ + 1 === questions.length ? "Finish" : "Next"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default StructuredQuizPage;
