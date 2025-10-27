import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/auth-context.jsx';
import {jwtDecode} from 'jwt-decode';

const BulkGeneratePage = () => {
  const [file, setFile] = useState(null);
  const [courses, setCourses] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [institutions, setInstitutions] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [selectedTemplateId, setSelectedTemplateId] = useState('');
  const [selectedInstitutionId, setSelectedInstitutionId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { token } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [coursesRes, templatesRes, institutionsRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_URL}/api/courses`),
          axios.get(`${import.meta.env.VITE_API_URL}/api/templates`),
          axios.get(`${import.meta.env.VITE_API_URL}/api/institutions`),
        ]);
        setCourses(coursesRes.data.content);
        setTemplates(templatesRes.data.content);
        setInstitutions(institutionsRes.data.content);
      } catch (err) {
        console.error('Failed to fetch dropdown data:', err);
        setError('Could not load data. Try refreshing the page.');
      }
    };
    fetchData();
  }, []);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !selectedCourseId || !selectedTemplateId || !selectedInstitutionId) {
      setError('Please fill all fields and select a file.');
      return;
    }
    setLoading(true);
    setError('');

    let requestedByUserId;
    try {
      const decodedToken = jwtDecode(token);
      requestedByUserId = decodedToken.userId;
      if (!requestedByUserId) throw new Error('User ID not found.');
    } catch (err) {
      setError('Authentication error. Please log out and log in again.');
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('courseId', selectedCourseId);
    formData.append('templateId', selectedTemplateId);
    formData.append('institutionId', selectedInstitutionId);
    formData.append('requestedByUserId', requestedByUserId);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/batches/generate-bulk`, formData);
      const batchId = response.data.split(': ')[1];
      alert(`Batch job started! Batch ID: ${batchId}`);
      navigate('/admin-dashboard');
    } catch (err) {
      console.error('Bulk generation failed:', err);
      setError('Bulk generation failed. Check your file and permissions.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-950 to-blue-900 p-8 flex justify-center items-start">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-xl space-y-6 text-white"
      >
        <h1 className="text-3xl font-bold mb-4 text-center text-white drop-shadow-md">
          Bulk Generate Certificates
        </h1>

        {/* Dropdowns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[{label:"Select Course", value:selectedCourseId, setValue:setSelectedCourseId, options:courses, keyField:"courseId", nameField:"courseName"},
            {label:"Select Template", value:selectedTemplateId, setValue:setSelectedTemplateId, options:templates, keyField:"templateId", nameField:"templateName"},
            {label:"Select Institution", value:selectedInstitutionId, setValue:setSelectedInstitutionId, options:institutions, keyField:"institutionId", nameField:"name"}].map((dropdown) => (
            <div key={dropdown.label}>
              <label className="block text-sm font-medium mb-1">{dropdown.label}</label>
              <select
                className="w-full px-4 py-2 rounded-lg bg-white text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={dropdown.value}
                onChange={(e) => dropdown.setValue(e.target.value)}
                required
              >
                <option value="" disabled>-- Choose an option --</option>
                {dropdown.options.map((o) => (
                  <option key={o[dropdown.keyField]} value={o[dropdown.keyField]}>
                    {o[dropdown.nameField]}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium mb-1">Upload CSV File</label>
          <div className="flex justify-center items-center px-6 py-8 border-2 border-dashed rounded-xl border-white/30 bg-white/5 hover:bg-white/10 transition-all cursor-pointer">
            <div className="text-center space-y-2">
              <svg className="mx-auto h-12 w-12 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 48 48">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" />
              </svg>
              <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white font-medium">
                Select File
                <input type="file" accept=".csv" className="hidden" onChange={handleFileChange} required />
              </label>
              {file && <p className="text-sm text-green-400 font-semibold">{file.name}</p>}
              <p className="text-xs text-white/70">Max size: 10MB</p>
            </div>
          </div>
        </div>

        {error && <p className="text-center text-red-400 font-medium">{error}</p>}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 rounded-xl font-semibold shadow-lg text-white transition-all duration-300"
        >
          {loading ? 'Processing...' : 'Start Bulk Generation'}
        </button>
      </form>
    </div>
  );
};

export default BulkGeneratePage;
