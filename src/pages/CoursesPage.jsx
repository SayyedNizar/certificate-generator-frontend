import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

// --- Reusable Course Card Component ---
const CourseCard = ({ course }) => (
  <div className="group bg-white rounded-xl shadow-lg border border-gray-200 p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 hover:border-indigo-500">
    <div className="flex items-center space-x-4 mb-3">
      {/* Icon */}
      <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </div>
      {/* Course Name */}
      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors duration-300">
        {course.courseName}
      </h3>
    </div>
    {/* Course Code */}
    <p className="text-sm text-gray-500">
      Course Code: {course.courseCode}
    </p>
  </div>
);

// --- Reusable Pagination Button Component ---
const PaginationButton = ({ onClick, disabled, children }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
  >
    {children}
  </button>
);

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const fetchCourses = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/courses?page=${page}&size=9&sort=courseName,asc`);
        setCourses(response.data.content);
        setTotalPages(response.data.totalPages);
        setError('');
      } catch (err) {
        console.error("Failed to fetch courses:", err);
        setError('Could not load courses. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourses();
  }, [page]); 

  // --- We add a key here to force React to re-render (and re-animate) the content 
  // when the loading state changes.
  return (
    <div key={isLoading ? 'loading' : 'loaded'}>
      {isLoading && (
        <p className="text-center text-gray-500">Loading courses...</p>
      )}
      {error && (
        <p className="text-center text-red-500">{error}</p>
      )}

      {/* --- THIS IS THE CHANGE --- */}
      {/* We add the 'animate-pop-in' class to the main content container */}
      {!isLoading && !error && (
        <div className="bg-white shadow-sm sm:rounded-2xl p-8 sm:p-12 animate-pop-in">
          {/* Page Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
              Available Courses
            </h1>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our full catalog of professional courses and start your learning journey today.
            </p>
          </div>

          {courses.length > 0 ? (
            <>
              {/* Courses Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {courses.map((course) => (
                  <CourseCard key={course.courseId} course={course} />
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="mt-12 flex justify-center items-center space-x-4">
                  <PaginationButton
                    onClick={() => setPage(p => Math.max(0, p - 1))}
                    disabled={page === 0}
                  >
                    Previous
                  </PaginationButton>
                  <span className="text-sm font-medium text-gray-700">
                    Page {page + 1} of {totalPages}
                  </span>
                  <PaginationButton
                    onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                    disabled={page === totalPages - 1}
                  >
                    Next
                  </PaginationButton>
                </div>
              )}
            </>
          ) : (
            // Empty State
            <div className="text-center py-16 px-6 bg-gray-50 rounded-lg">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <h3 className="mt-2 text-2xl font-semibold text-gray-800">No Courses Found</h3>
              <p className="mt-1 text-gray-500">There are currently no courses available. Please check back later.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CoursesPage;

