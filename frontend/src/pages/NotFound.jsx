import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gray-50 p-4">
      <div className="text-center max-w-md">
        <AlertCircle className="w-24 h-24 text-indigo-400 mx-auto mb-6" />
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Page Not Found</h2>
        <p className="text-gray-500 mb-8">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="bg-primary text-white hover:bg-indigo-700 px-6 py-3 rounded-lg font-medium transition-colors inline-block"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
