import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Shield, Bell, CheckSquare, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const UserDashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="glass-panel p-8 dashboard-gradient text-white rounded-2xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <User className="w-32 h-32" />
          </div>
          <h1 className="text-3xl font-bold mb-2">User Dashboard</h1>
          <p className="text-indigo-100">Welcome, {user?.name}. Manage your profile and tasks.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          <div className="glass-panel p-6 flex items-center bg-blue-500 text-white shadow-md">
            <div className="flex-1">
              <p className="text-sm font-medium opacity-80 uppercase tracking-wider mb-1">My Tasks</p>
              <h3 className="text-3xl font-bold">5</h3>
            </div>
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <CheckSquare className="w-6 h-6" />
            </div>
          </div>
          
          <div className="glass-panel p-6 flex items-center bg-green-500 text-white shadow-md">
            <div className="flex-1">
              <p className="text-sm font-medium opacity-80 uppercase tracking-wider mb-1">Notifications</p>
              <h3 className="text-3xl font-bold">3</h3>
            </div>
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <Bell className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="glass-panel p-8 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Your Information
          </h2>
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-gray-50">
              <span className="text-gray-500 w-32 font-medium">Name:</span>
              <span className="text-gray-900 font-medium">{user?.name}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-gray-50">
              <span className="text-gray-500 w-32 font-medium">Email:</span>
              <span className="text-gray-900">{user?.email}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center py-3">
              <span className="text-gray-500 w-32 font-medium">Role:</span>
              <span className="bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider">
                {user?.role}
              </span>
            </div>
          </div>
        </div>

        {/* Info banner */}
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg p-4 flex items-start gap-3 shadow-sm">
          <Shield className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-sm">User Access Level</h4>
            <p className="text-xs mt-1 text-yellow-700">You have basic access to view your profile and tasks.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserDashboard;
