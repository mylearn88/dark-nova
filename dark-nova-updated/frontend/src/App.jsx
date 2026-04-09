import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetails from "./pages/BookDetails";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Checkout from "./pages/Checkout";
import Test from "./pages/Test";
import Quiz from "./pages/Quiz";
import PastPapers from "./pages/Pastpapers";

import DailyLessonPlanner from "./pages/DailyLessonPlanner";
import SubjectLessons from "./pages/SubjectLessons";
import DailyTest from "./pages/DailyTest";

import News from "./pages/News";
import TakhleeqNews from "./pages/TakhleeqNews";

import MockTest from "./pages/Mocktest";
import MonthlyTest from "./pages/MonthlyTest";
import InternalTest from "./pages/Internaltest"; // ✅ ONLY ONE
import InternalTestDetail from "./pages/InternalTestDetails";

import AdminBooks from "./pages/AdminBooks";
import AdminHome from "./pages/AdminHome";
import AdminNavbar from "./pages/AdminNavbar";
import AdminDailyTest from "./pages/AdminDailyTest";

import { CartProvider } from "./context/CartContext";

function App() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-slate-900">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books" element={<Books />} />
            <Route path="/books/:id" element={<BookDetails />} />
            {/* Admin login removed */}
            <Route path="/admin" element={<AdminHome />} />
            <Route path="/admin/books" element={<AdminBooks />} />
            <Route path="/admin/navbar" element={<AdminNavbar />} />
            <Route path="/admin/daily-test" element={<AdminDailyTest />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/past-papers" element={<PastPapers />} />

            {/* Daily Planner */}
            <Route path="/dyl" element={<DailyLessonPlanner />} />
            <Route path="/dyl/:classId/:subjectId" element={<SubjectLessons />} />
            <Route path="/daily-test" element={<DailyTest />} />

            {/* News */}
            <Route path="/news" element={<News />} />
            <Route path="/news/takhleeq" element={<TakhleeqNews />} />

            {/* Tests */}
            <Route path="/mock-test" element={<MockTest />} />
            <Route path="/monthly-test" element={<MonthlyTest />} />
            <Route path="/internal-test" element={<InternalTest />} />
            <Route path="/internal-test/:testId" element={<InternalTestDetail />} />

            <Route path="/test" element={<Test />} />
            <Route path="/quiz" element={<Quiz />} />
            {/* admin/books already defined above */}



            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
