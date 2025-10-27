import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CreateCoursePage = () => {
  const [formData, setFormData] = useState({
    courseName: '',
    courseCode: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/courses`, formData);
      toast.success('🎉 Course created successfully!', {
        position: 'top-center',
        autoClose: 2000,
        hideProgressBar: false,
        pauseOnHover: true,
        draggable: true,
      });
      setTimeout(() => navigate('/courses'), 2200);
    } catch (err) {
      console.error('Failed to create course:', err);
      toast.error('❌ Failed to create course. Please try again.', {
        position: 'top-center',
      });
      setError('Failed to create course. Please check the details and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 flex items-center justify-center py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6"
      >
        <h1 className="text-3xl font-bold text-center text-gray-900">Create New Course</h1>

        <div>
          <label htmlFor="courseName" className="block text-sm font-medium text-gray-700">Course Name</label>
          <input
            type="text"
            name="courseName"
            id="courseName"
            required
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900"
            value={formData.courseName}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="courseCode" className="block text-sm font-medium text-gray-700">Course Code</label>
          <input
            type="text"
            name="courseCode"
            id="courseCode"
            required
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900"
            value={formData.courseCode}
            onChange={handleChange}
          />
        </div>

        {error && <p className="text-sm text-red-600 text-center">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition-all duration-200 disabled:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          {loading ? 'Creating...' : 'Create Course'}
        </button>
      </form>

      {/* Toast Container */}
      <ToastContainer />
    </div>
  );
};

export default CreateCoursePage;
