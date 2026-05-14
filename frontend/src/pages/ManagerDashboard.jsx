import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Users, BarChart3, Clock, Briefcase, Info, FileText, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const ManagerDashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="glass-panel p-8 manager-gradient text-white rounded-2xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Users className="w-32 h-32" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Manager Dashboard</h1>
          <p className="text-indigo-100">Welcome, {user?.name}. Manage your team efficiently.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 flex items-center justify-between border-b-4 border-indigo-500 shadow-sm">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Team Members</p>
              <h3 className="text-2xl font-bold text-gray-900">10</h3>
            </div>
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
          </div>
          
          <div className="glass-panel p-6 flex items-center justify-between border-b-4 border-green-500 shadow-sm">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Active Projects</p>
              <h3 className="text-2xl font-bold text-gray-900">8</h3>
            </div>
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6" />
            </div>
          </div>

          <div className="glass-panel p-6 flex items-center justify-between border-b-4 border-yellow-500 shadow-sm">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Pending Approvals</p>
              <h3 className="text-2xl font-bold text-gray-900">4</h3>
            </div>
            <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="glass-panel p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold mb-4 text-gray-800 flex items-center gap-2">
              <FileText className="w-5 h-5 text-gray-500" />
              Recent Activities
            </h2>
            <ul className="space-y-3 text-sm text-gray-600 list-disc pl-5">
              <li>Approved project proposal from Team A</li>
              <li>Reviewed performance reports</li>
              <li>Scheduled team meeting for next week</li>
              <li>Assigned new tasks to team members</li>
            </ul>
          </div>

          {/* Profile Info */}
          <div className="glass-panel p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold mb-4 text-gray-800 flex items-center gap-2">
              <User className="w-5 h-5 text-gray-500" />
              Manager Information
            </h2>
            <div className="space-y-4">
              <div className="flex border-b border-gray-50 pb-2">
                <span className="text-gray-500 w-24 text-sm font-medium">Name:</span>
                <span className="text-gray-900 text-sm font-medium">{user?.name}</span>
              </div>
              <div className="flex border-b border-gray-50 pb-2">
                <span className="text-gray-500 w-24 text-sm font-medium">Email:</span>
                <span className="text-gray-900 text-sm">{user?.email}</span>
              </div>
              <div className="flex pb-2">
                <span className="text-gray-500 w-24 text-sm font-medium">Role:</span>
                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">
                  {user?.role}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Info banner */}
        <div className="bg-blue-50 border border-blue-200 text-blue-800 rounded-lg p-4 flex items-start gap-3 shadow-sm">
          <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-sm">Manager Access Level</h4>
            <p className="text-xs mt-1 text-blue-700">You can manage team members, approve requests, and oversee projects.</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Link to="/dashboard" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm">
            View User Dashboard
          </Link>
          {user?.role === 'admin' && (
            <Link to="/admin" className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium shadow-sm">
              Go to Admin Dashboard
            </Link>
          )}
        </div>

      </div>
    </div>
  );
};

export default ManagerDashboard;
