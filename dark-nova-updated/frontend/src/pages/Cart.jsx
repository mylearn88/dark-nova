import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';

const Cart = () => {
    const { cart, removeFromCart, clearCart } = useCart();

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-3xl font-bold mb-4 dark:text-white">Your Cart is Empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added any books yet.</p>
                <Link to="/books" className="bg-accent text-white px-6 py-3 rounded-full font-bold hover:bg-blue-600 transition-colors">
                    Browse Books
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 dark:text-white">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-2/3">
                    <div className="bg-white dark:bg-secondary rounded-xl shadow-md overflow-hidden">
                        {cart.map((item) => (
                            <div key={item._id} className="p-6 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <img src={item.coverImage} alt={item.title} className="w-16 h-24 object-cover rounded" />
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
                                        <p className="text-slate-600 dark:text-slate-400 custom-sm">{item.author}</p>
                                        <p className="text-blue-600 dark:text-blue-400 font-bold mt-1">${item.price} x {item.quantity}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item._id)}
                                    className="text-red-500 hover:text-red-700 p-2"
                                >
                                    <FaTrash size={18} />
                                </button>
                            </div>
                        ))}
                    </div>
                    <button
                        onClick={clearCart}
                        className="mt-4 text-red-600 hover:underline text-sm font-medium"
                    >
                        Clear Cart
                    </button>
                </div>

                <div className="lg:w-1/3">
                    <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-md border border-slate-100 dark:border-slate-700">
                        <h2 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Order Summary</h2>
                        <div className="flex justify-between mb-4 text-slate-600 dark:text-slate-300 font-medium">
                            <span>Subtotal</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div className="border-t border-slate-200 dark:border-slate-700 pt-4 flex justify-between font-bold text-xl text-slate-900 dark:text-white mb-8">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <Link to="/checkout" className="block w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-colors shadow-lg text-center">
                            Proceed to Checkout
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
