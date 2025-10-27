import React from 'react';
import { Link } from 'react-router-dom';

// This component will create a consistent header for all our dashboard pages
const PageHeader = ({ title, description, buttonText, buttonTo }) => {
  return (
    <div className="mb-8 md:flex md:items-center md:justify-between">
      <div className="flex-1 min-w-0">
        <h2 className="text-3xl font-bold leading-7 text-gray-900 sm:truncate sm:tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-lg text-gray-500">
            {description}
          </p>
        )}
      </div>
      {buttonText && buttonTo && (
        <div className="mt-4 flex md:ml-4 md:mt-0">
          <Link
            to={buttonTo}
            className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <svg className="-ml-0.5 mr-1.5 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
            </svg>
            {buttonText}
          </Link>
        </div>
      )}
    </div>
  );
};

export default PageHeader;

