import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { FaArrowLeft, FaCartPlus, FaBookOpen } from 'react-icons/fa';

// Same dummy data for fallback
const DUMMY_BOOKS = [
    {
        _id: '1',
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        description: "A novel set in the Jazz Age that tells the story of Jay Gatsby.",
        coverImage: "https://upload.wikimedia.org/wikipedia/commons/7/7a/The_Great_Gatsby_Cover_1925_Retouched.jpg",
        price: 15.99,
        category: "Classic",
        pdfUrl: "#"
    },
    {
        _id: '2',
        title: "1984",
        author: "George Orwell",
        description: "A dystopian social science fiction novel.",
        coverImage: "https://m.media-amazon.com/images/I/71kXa1-0mfL._AC_UF1000,1000_QL80_.jpg",
        price: 12.99,
        category: "Dystopian",
        pdfUrl: "#"
    },
    {
        _id: '3',
        title: "Clean Code",
        author: "Robert C. Martin",
        description: "A Handbook of Agile Software Craftsmanship.",
        coverImage: "https://m.media-amazon.com/images/I/41xShlnTZTL._SX376_BO1,204,203,200_.jpg",
        price: 29.99,
        category: "Tech",
        pdfUrl: "#"
    }
];

const BookDetails = () => {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchBook = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/books/${id}`, { timeout: 2000 });
                setBook(res.data);
            } catch (err) {
                // Fallback
                const found = DUMMY_BOOKS.find(b => b._id === id);
                setBook(found);
            }
        };
        fetchBook();
    }, [id]);

    if (!book) return <div className="text-center py-20 dark:text-white">Loading...</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/books" className="inline-flex items-center text-accent hover:underline mb-8 hover:-translate-x-1 transition-transform">
                <FaArrowLeft className="mr-2" /> Back to Books
            </Link>

            <div className="bg-white dark:bg-secondary rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row opacity-0 animate-fade-in">
                <div className="md:w-1/3 overflow-hidden group">
                    <img
                        src={book.coverImage}
                        alt={book.title}
                        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                    />
                </div>

                <div className="p-8 md:w-2/3 flex flex-col justify-between">
                    <div className="opacity-0 animate-slide-up delay-100">
                        <span className="text-sm font-semibold text-accent uppercase tracking-wider">{book.category}</span>
                        <h1 className="text-4xl font-bold mt-2 mb-2 dark:text-white">{book.title}</h1>
                        <p className="text-xl text-gray-500 dark:text-gray-400 mb-6">{book.author}</p>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                            {book.description}
                        </p>
                        <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-6">
                            PKR {book.price}
                        </div>
                    </div>

                    <div className="flex space-x-4 opacity-0 animate-slide-up delay-200">
                        <button
                            onClick={() => addToCart(book)}
                            className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3 px-6 rounded-xl font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg hover:-translate-y-1 transform active:scale-95 duration-200"
                        >
                            <FaCartPlus /> Add to Cart
                        </button>
                        {book.pdfUrl && (
                            <a
                                href={book.pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg hover:-translate-y-1 transform active:scale-95 duration-200"
                            >
                                <FaBookOpen /> Read PDF
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;
