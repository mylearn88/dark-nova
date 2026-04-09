import React from 'react';
import { Link } from 'react-router-dom';
import { FaEye } from 'react-icons/fa';

const BookCard = ({ book }) => {
    return (
        <div className="bg-white dark:bg-secondary rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden flex flex-col h-full border border-gray-100 dark:border-gray-700">
            <div className="relative h-64 overflow-hidden">
                <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
                    <Link to={`/books/${book._id}`} className="bg-white text-gray-900 px-4 py-2 rounded-full font-bold flex items-center gap-2 hover:bg-accent hover:text-white transition-colors">
                        <FaEye /> View Details
                    </Link>
                </div>
            </div>
            
            <div className="p-5 flex-grow flex flex-col">
                <div className="flex-grow">
                    <span className="text-xs font-semibold text-accent uppercase tracking-wider">{book.category}</span>
                    <h3 className="text-lg font-bold mt-1 mb-1 leading-tight">{book.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{book.author}</p>
                </div>

                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                    <span className="text-xl font-bold text-green-600 dark:text-green-400">PKR {book.price}</span>
                </div>
            </div>
        </div>
    );
};

export default BookCard;
