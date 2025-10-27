import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CreateCertificatePage = () => {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [institutions, setInstitutions] = useState([]);

  const [selectedUserId, setSelectedUserId] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [selectedTemplateId, setSelectedTemplateId] = useState('');
  const [selectedInstitutionId, setSelectedInstitutionId] = useState('');
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [usersRes, coursesRes, templatesRes, institutionsRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_URL}/api/users?size=1000`),
          axios.get(`${import.meta.env.VITE_API_URL}/api/courses?size=1000`),
          axios.get(`${import.meta.env.VITE_API_URL}/api/templates?size=1000`),
          axios.get(`${import.meta.env.VITE_API_URL}/api/institutions?size=1000`)
        ]);

        setUsers(usersRes.data.content.filter(user => user.role === 'STUDENT'));
        setCourses(coursesRes.data.content);
        setTemplates(templatesRes.data.content);
        setInstitutions(institutionsRes.data.content);
      } catch (err) {
        console.error("Failed to fetch data:", err);
        toast.error("Failed to load dropdown data!", { position: "top-center" });
        setError("Could not load necessary data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedUserId || !selectedCourseId || !selectedTemplateId || !selectedInstitutionId || !issueDate) {
      toast.warn("Please fill all fields!", { position: "top-center" });
      return;
    }

    setLoading(true);
    setError('');

    const certificateData = {
      user: { id: selectedUserId },
      course: { courseId: selectedCourseId },
      certificateTemplate: { templateId: selectedTemplateId },
      institution: { institutionId: selectedInstitutionId },
      certificateNumber: `MANUAL-${Date.now()}`,
      dateOfIssue: issueDate
    };

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/certificates/`, certificateData);
      toast.success("🎉 Certificate created successfully!", { position: "top-center" });
      setTimeout(() => navigate(-1), 2000);
    } catch (err) {
      console.error('Failed to create certificate:', err);
      toast.error("Failed to create certificate!", { position: "top-center" });
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-center text-gray-500 mt-10">Loading data...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-gray-100 to-blue-100 py-10 px-6">
      <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">🎓 Issue Certificate</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Student */}
          <div>
            <label htmlFor="userId" className="block text-sm font-semibold text-gray-700 mb-1">Select Student</label>
            <select
              id="userId"
              required
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="w-full border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
            >
              <option value="" disabled>-- Choose a Student --</option>
              {users.map(user => <option key={user.id} value={user.id}>{user.name} ({user.email})</option>)}
            </select>
          </div>

          {/* Course */}
          <div>
            <label htmlFor="courseId" className="block text-sm font-semibold text-gray-700 mb-1">Select Course</label>
            <select
              id="courseId"
              required
              value={selectedCourseId}
              onChange={(e) => setSelectedCourseId(e.target.value)}
              className="w-full border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
            >
              <option value="" disabled>-- Choose a Course --</option>
              {courses.map(course => <option key={course.courseId} value={course.courseId}>{course.courseName}</option>)}
            </select>
          </div>

          {/* Template */}
          <div>
            <label htmlFor="templateId" className="block text-sm font-semibold text-gray-700 mb-1">Select Template</label>
            <select
              id="templateId"
              required
              value={selectedTemplateId}
              onChange={(e) => setSelectedTemplateId(e.target.value)}
              className="w-full border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
            >
              <option value="" disabled>-- Choose a Template --</option>
              {templates.map(template => <option key={template.templateId} value={template.templateId}>{template.templateName}</option>)}
            </select>
          </div>

          {/* Institution */}
          <div>
            <label htmlFor="institutionId" className="block text-sm font-semibold text-gray-700 mb-1">Select Institution</label>
            <select
              id="institutionId"
              required
              value={selectedInstitutionId}
              onChange={(e) => setSelectedInstitutionId(e.target.value)}
              className="w-full border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
            >
              <option value="" disabled>-- Choose an Institution --</option>
              {institutions.map(inst => <option key={inst.institutionId} value={inst.institutionId}>{inst.name}</option>)}
            </select>
          </div>

          {/* Issue Date */}
          <div>
            <label htmlFor="issueDate" className="block text-sm font-semibold text-gray-700 mb-1">Issue Date</label>
            <input
              type="date"
              id="issueDate"
              required
              value={issueDate}
              onChange={(e) => setIssueDate(e.target.value)}
              className="w-full border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all duration-300 shadow-md disabled:bg-gray-400"
          >
            {loading ? 'Issuing...' : 'Issue Certificate'}
          </button>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default CreateCertificatePage;
