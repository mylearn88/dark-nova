import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, setToken } from '../admin/api';
import { FaArrowLeft, FaLock } from 'react-icons/fa';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      const res = await api.post('/api/auth/login', { email, password });
      setToken(res.data?.token);
      navigate('/admin');
    } catch (err) {
      setError(err?.response?.data?.message || 'Login fail. Email/Password check karein.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="max-w-lg mx-auto bg-white dark:bg-secondary rounded-2xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold dark:text-white flex items-center gap-2">
            <FaLock /> Admin Login
          </h1>
          <Link to="/" className="text-accent font-semibold inline-flex items-center gap-2">
            <FaArrowLeft /> Back
          </Link>
        </div>

        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Email aur password se login karein.
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={submit} className="space-y-3">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Admin Email"
            className="w-full px-4 py-3 rounded-xl border bg-white dark:bg-slate-800 dark:text-white"
            type="email"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl border bg-white dark:bg-slate-800 dark:text-white"
            type="password"
            required
          />
          <button
            disabled={loading}
            className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3 rounded-xl font-bold disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          Note: pehle backend/.env me <b>ADMIN_EMAIL</b>, <b>ADMIN_PASSWORD</b>, <b>JWT_SECRET</b> set karein,
          phir ONE time: <code>POST /api/auth/bootstrap</code> run karein.
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
