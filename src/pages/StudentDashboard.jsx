import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/auth-context';
import axios from 'axios';
import './StudentDashboard.css'; // new css for gradient background

const StudentDashboard = () => {
  const [certificates, setCertificates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/certificates/my-certificates`);
        setCertificates(response.data.content);
        setError('');
      } catch (err) {
        console.error("Failed to fetch certificates:", err);
        setError('Could not load your certificates. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchCertificates();
  }, []);

  const handleDownload = async (certificateId) => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/certificates/${certificateId}/download`, {
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `certificate-${certificateId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to download certificate:", err);
      alert('Failed to download the certificate. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <p className="loading-text">Loading your certificates...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-screen">
        <p className="error-text">{error}</p>
      </div>
    );
  }

  return (
    <div className="student-dashboard-bg py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white drop-shadow-lg">
            Welcome, <span className="text-yellow-300">{user?.email}</span>!
          </h1>
          <p className="mt-3 text-lg text-gray-200">
            Here are your <span className="font-semibold text-yellow-200">well-earned certificates</span>.
          </p>
        </div>

        {/* Certificates Grid */}
        {certificates.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificates.map((cert) => (
              <div
                key={cert.certificateId}
                className="backdrop-blur-md bg-white/20 border border-white/30 shadow-lg rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">{cert.course.courseName}</h3>
                  <p className="text-sm text-gray-200">
                    Issued on: <span className="font-medium">{cert.dateOfIssue}</span>
                  </p>
                  <p className="text-xs text-gray-300 mt-1">Certificate ID: {cert.certificateNumber}</p>
                </div>

                <button
                  onClick={() => handleDownload(cert.certificateId)}
                  className="mt-6 w-full bg-yellow-400 text-gray-900 font-semibold py-2 px-4 rounded-lg hover:bg-yellow-300 transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400"
                >
                  Download PDF
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-8 backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl shadow-lg max-w-3xl mx-auto text-white">
            <h3 className="text-2xl font-semibold">No Certificates Yet</h3>
            <p className="mt-3 text-gray-200">
              It looks like you haven't earned any certificates yet.
            </p>
            <Link
              to="/courses"
              className="mt-6 inline-block bg-yellow-400 text-gray-900 font-semibold py-3 px-8 rounded-lg hover:bg-yellow-300 transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400"
            >
              Browse Courses
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
