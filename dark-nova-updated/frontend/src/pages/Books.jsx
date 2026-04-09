import React, { useState, useEffect } from "react";
import axios from "axios";
import BookCard from "../components/BookCard";

// Fallback data
const DUMMY_BOOKS = [
  {
    _id: "1",
    title: "Class 9 Math",
    author: "Punjab Textbook Board",
    coverImage: "https://via.placeholder.com/300x400?text=Class+9+Math",
    price: 500,
    category: "QAIDAY",
    classLevel: "9",
  },
  {
    _id: "2",
    title: "Class 10 Physics",
    author: "Punjab Textbook Board",
    coverImage: "https://via.placeholder.com/300x400?text=Class+10+Physics",
    price: 520,
    category: "WORKS BOOKS",
    classLevel: "10",
  },
  {
    _id: "3",
    title: "Class 11 Chemistry",
    author: "Punjab Textbook Board",
    coverImage: "https://via.placeholder.com/300x400?text=Class+11+Chemistry",
    price: 650,
    category: "MODEL PAPERS",
    classLevel: "11",
  },
  {
    _id: "4",
    title: "Class 12 English",
    author: "Punjab Textbook Board",
    coverImage: "https://via.placeholder.com/300x400?text=Class+12+English",
    price: 480,
    category: "SMART BOOKS",
    classLevel: "12",
  },
];

const Books = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedClass, setSelectedClass] = useState("All");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/books", {
          timeout: 2000,
        });
        const data = res.data?.length ? res.data : DUMMY_BOOKS;
        setBooks(data);
        setFilteredBooks(data);
      } catch {
        setBooks(DUMMY_BOOKS);
        setFilteredBooks(DUMMY_BOOKS);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  // Filtering logic
  useEffect(() => {
    let updated = [...books];

    if (selectedCategory !== "All") {
      updated = updated.filter(
        (book) => book.category === selectedCategory
      );
    }

    if (selectedClass !== "All") {
      updated = updated.filter(
        (book) => book.classLevel === selectedClass
      );
    }

    setFilteredBooks(updated);
  }, [selectedCategory, selectedClass, books]);

  if (loading)
    return (
      <div className="text-center py-20 text-xl dark:text-white">
        Loading Books...
      </div>
    );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 dark:text-white">
        Our Collection
      </h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-8">

        {/* CATEGORY Dropdown */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 rounded bg-white dark:bg-slate-800 dark:text-white border"
        >
          <option value="All">CATEGORY</option>
          <option value="QAIDAY">QAIDAY</option>
          <option value="WORKS BOOKS">WORKS BOOKS</option>
          <option value="KHUSKHATI">KHUSKHATI</option>
          <option value="URDU GRAMMERS">URDU GRAMMERS</option>
          <option value="ENGLISH GRAMMERS">ENGLISH GRAMMERS</option>
          <option value="PRACTICE TEST">PRACTICE TEST</option>
          <option value="EXAM POINTS">EXAM POINTS</option>
          <option value="MOCK TEST">MOCK TEST</option>
          <option value="LEARNING MATERIAL">LEARNING MATERIAL</option>
          <option value="SMART BOOKS">SMART BOOKS</option>
          <option value="MODEL PAPERS">MODEL PAPERS</option>
        </select>

        {/* CLASS Dropdown (1–12) */}
        {/* <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="px-4 py-2 rounded bg-white dark:bg-slate-800 dark:text-white border"
        >
          <option value="All">ALL CLASSES</option>
          {[...Array(12)].map((_, i) => (
            <option key={i + 1} value={`${i + 1}`}>
              Class {i + 1}
            </option>
          ))}
        </select> */}
      </div>

      {/* Books Grid */}
      {filteredBooks.length === 0 ? (
        <p className="text-red-500 font-semibold">
          No books found for selected filters.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredBooks.map((book, index) => (
            <div
              key={book._id}
              className="opacity-0 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <BookCard book={book} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Books;
