import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { setToken } from '../admin/api';
import { FaBook, FaBars, FaSignOutAlt } from 'react-icons/fa';

const AdminHome = () => {
  const navigate = useNavigate();

  const logout = () => {
    setToken('');
    // Login removed: stay in admin
    navigate('/admin');
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="max-w-3xl mx-auto bg-white dark:bg-secondary rounded-2xl shadow-xl p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold dark:text-white">Admin Panel</h1>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              Yahan se aap Books aur Navbar (dropdown links) manage kar sakte hain.
            </p>
          </div>
          <button onClick={logout} className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold inline-flex items-center gap-2">
            <FaSignOutAlt /> Logout
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/admin/books" className="p-5 rounded-2xl border dark:border-slate-700 hover:shadow-md transition bg-white/70 dark:bg-slate-900">
            <div className="text-xl font-bold dark:text-white inline-flex items-center gap-2"><FaBook /> Books</div>
            <div className="text-gray-600 dark:text-gray-300 mt-1">Add / Update / Delete books</div>
          </Link>
          <Link to="/admin/navbar" className="p-5 rounded-2xl border dark:border-slate-700 hover:shadow-md transition bg-white/70 dark:bg-slate-900">
            <div className="text-xl font-bold dark:text-white inline-flex items-center gap-2"><FaBars /> Navbar</div>
            <div className="text-gray-600 dark:text-gray-300 mt-1">Dropdown aur links ko add/update/delete</div>
          </Link>
          <Link to="/admin/daily-test" className="p-5 rounded-2xl border dark:border-slate-700 hover:shadow-md transition bg-white/70 dark:bg-slate-900">
            <div className="text-xl font-bold dark:text-white inline-flex items-center gap-2"><FaBook /> Daily Test</div>
            <div className="text-gray-600 dark:text-gray-300 mt-1">Add Daily Test PDF (Day Wise)</div>
          </Link>
        </div>
      </div>
    </div >
  );
};

export default AdminHome;
