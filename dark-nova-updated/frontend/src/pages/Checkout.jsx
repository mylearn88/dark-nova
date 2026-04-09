import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Checkout = () => {
    const { cart } = useCart();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        city: '',
        zip: ''
    });

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Order Placed Successfully! (This is a simplified demo)');
        // In a real app, you would send this to the backend here
    };

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-6 py-20 text-center">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">Your cart is empty</h2>
                <Link to="/books" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">Go Shopping</Link>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 dark:bg-slate-900 min-h-screen py-16 transition-colors duration-300">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">Checkout</h1>

                <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Shipping Form */}
                    <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Shipping Details</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">First Name</label>
                                    <input required name="firstName" onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Last Name</label>
                                    <input required name="lastName" onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                                <input required name="email" onChange={handleChange} type="email" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Address</label>
                                <input required name="address" onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">City</label>
                                    <input required name="city" onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">ZIP Code</label>
                                    <input required name="zip" onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                                </div>
                            </div>
                            <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30 mt-8">
                                Place Order (${total})
                            </button>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 h-fit">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Order Summary</h2>
                        <div className="space-y-4 mb-6">
                            {cart.map((item) => (
                                <div key={item._id} className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-700">
                                    <div>
                                        <p className="font-bold text-slate-900 dark:text-white">{item.title}</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">Qty: {item.quantity}</p>
                                    </div>
                                    <p className="font-bold text-slate-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between items-center text-xl font-bold border-t border-slate-100 dark:border-slate-700 pt-6">
                            <span className="text-slate-900 dark:text-white">Total</span>
                            <span className="text-blue-600 dark:text-blue-400">${total}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
