import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const EditCoursePage = () => {
  // useParams hook gets the 'id' from the URL (e.g., /edit/101)
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    courseName: '',
    courseCode: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // useEffect runs when the component first loads to fetch the existing course data
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/courses/${id}`);
        setFormData({
          courseName: response.data.courseName,
          courseCode: response.data.courseCode,
        });
      } catch (err) {
        setError('Failed to load course data. The course may not exist.');
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]); // The dependency array [id] means this runs again if the id in the URL changes

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Send a PUT request to the backend's update endpoint
      await axios.put(`${import.meta.env.VITE_API_URL}/api/courses/${id}`, formData);
      alert('Course updated successfully!');
      navigate('/admin/manage-courses'); // Redirect back to the course list
    } catch (err) {
      setError('Failed to update course. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="max-w-2xl mx-auto">
      
      <h1 className="text-3xl font-bold mb-6">Edit Course</h1>
      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-lg shadow-md">
        <div>
          <label htmlFor="courseName" className="block text-sm font-medium text-gray-700">Course Name</label>
          <input
            type="text"
            name="courseName"
            id="courseName"
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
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
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            value={formData.courseCode}
            onChange={handleChange}
          />
        </div>
        <div>
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCoursePage;
