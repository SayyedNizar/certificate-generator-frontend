import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/auth-context.jsx';
import { jwtDecode } from 'jwt-decode';
import { Lock } from 'lucide-react';
import { toast } from 'react-hot-toast';

const LoginPage = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login`, formData);
      const token = response.data;
      await login(token);

      toast.success('Login Successful!');
      const decodedToken = jwtDecode(token);
      const userRoles = decodedToken.roles;

      if (userRoles.includes('ADMIN')) navigate('/admin-dashboard');
      else if (userRoles.includes('INSTRUCTOR')) navigate('/instructor-dashboard');
      else navigate('/student-dashboard');
    } catch {
      toast.error('Invalid username or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center animated-bg">
      <div className="max-w-md w-full animate-pop-in">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 sm:p-10">
          {/* Header Section */}
          <div className="text-center">
            <div
              className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-indigo-600 mb-6 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '100ms' }}
            >
              <Lock className="h-8 w-8" />
            </div>

            <h2
              className="text-3xl font-extrabold text-gray-900 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '200ms' }}
            >
              Sign in to your account
            </h2>

            <p
              className="mt-2 text-sm text-gray-600 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '300ms' }}
            >
              Or{' '}
              <Link
                to="/register"
                className="font-medium text-indigo-600 hover:text-indigo-500"
              >
                create a new account
              </Link>
            </p>
          </div>

          {/* Login Form */}
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <input
                id="username"
                name="username"
                type="email"
                autoComplete="email"
                required
                className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="you@example.com"
                value={formData.username}
                onChange={handleChange}
              />
            </div>

            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="flex items-center justify-end opacity-0 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
              <div className="text-sm">
                <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">
                  Forgot your password?
                </a>
              </div>
            </div>

            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '700ms' }}>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 disabled:bg-gray-400 active:scale-95"
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 🔥 Custom Animated Background */}
      <style>
        {`
          @keyframes gradientShift {
            0% {
              background-color: #d1fae5; /* light green */
            }
            25% {
              background-color: #e0f2fe; /* light blue */
            }
            50% {
              background-color: #ede9fe; /* light purple */
            }
            75% {
              background-color: #fef9c3; /* light yellow */
            }
            100% {
              background-color: #d1fae5; /* back to light green */
            }
          }

          .animated-bg {
            animation: gradientShift 12s ease-in-out infinite;
            transition: background-color 2s ease-in-out;
          }
        `}
      </style>
    </div>
  );
};

export default LoginPage;
