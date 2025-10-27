import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { PencilIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/solid';

const ManageCoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCourses = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/courses?size=100`);
      setCourses(response.data.content);
      setError('');
    } catch (err) {
      console.error("Failed to fetch courses:", err);
      setError('Could not load courses. You may not have permission.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleDelete = async (courseId) => {
    if (window.confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/api/courses/${courseId}`);
        alert('Course deleted successfully!');
        fetchCourses(); 
      } catch (err) {
        console.error('Failed to delete course:', err);
        alert('Failed to delete the course. Please try again.');
      }
    }
  };

  if (isLoading) return <p className="text-center mt-10 text-gray-700">Loading courses...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Manage Courses</h1>
          <Link 
            to="/admin/create-course"
            className="flex items-center gap-2 bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-all shadow-md"
          >
            <PlusIcon className="h-5 w-5" />
            Add New Course
          </Link>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course Code</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {courses.map((course) => (
                <tr key={course.courseId} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{course.courseName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{course.courseCode}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium flex justify-end gap-4">
                    <Link 
                      to={`/admin/manage-courses/edit/${course.courseId}`}
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-900"
                    >
                      <PencilIcon className="h-5 w-5" />
                      Edit
                    </Link>
                    <button 
                      onClick={() => handleDelete(course.courseId)}
                      className="flex items-center gap-1 text-red-600 hover:text-red-900"
                    >
                      <TrashIcon className="h-5 w-5" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {courses.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-center text-gray-500">
                    No courses available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageCoursesPage;
