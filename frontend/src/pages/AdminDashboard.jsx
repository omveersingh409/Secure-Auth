import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Shield, Users, Activity, Settings, AlertTriangle, UserCheck, FileText, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="glass-panel p-8 admin-gradient text-white rounded-2xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Shield className="w-32 h-32" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-red-100">Welcome, {user?.name}. You have full system control.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-panel p-6 flex items-center justify-between border-l-4 border-indigo-500">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Total Users</p>
              <h3 className="text-2xl font-bold text-gray-900">100</h3>
            </div>
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </div>
          </div>
          
          <div className="glass-panel p-6 flex items-center justify-between border-l-4 border-purple-500">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Total Managers</p>
              <h3 className="text-2xl font-bold text-gray-900">15</h3>
            </div>
            <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>

          <div className="glass-panel p-6 flex items-center justify-between border-l-4 border-orange-500">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Total Admins</p>
              <h3 className="text-2xl font-bold text-gray-900">3</h3>
            </div>
            <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
          </div>

          <div className="glass-panel p-6 flex items-center justify-between border-l-4 border-green-500">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">System Health</p>
              <h3 className="text-2xl font-bold text-green-600">Good</h3>
            </div>
            <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Actions */}
          <div className="glass-panel p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold mb-4 text-gray-800 flex items-center gap-2">
              <Settings className="w-5 h-5 text-gray-500" />
              Admin Actions
            </h2>
            <div className="space-y-3">
              <button className="w-full text-left p-4 rounded-xl border border-blue-100 bg-blue-50 hover:bg-blue-100 transition-colors">
                <p className="font-semibold text-blue-800">Manage Users</p>
                <p className="text-xs text-blue-600 mt-1">Add, edit, or remove users</p>
              </button>
              <button className="w-full text-left p-4 rounded-xl border border-purple-100 bg-purple-50 hover:bg-purple-100 transition-colors">
                <p className="font-semibold text-purple-800">System Settings</p>
                <p className="text-xs text-purple-600 mt-1">Configure system preferences</p>
              </button>
              <button className="w-full text-left p-4 rounded-xl border border-green-100 bg-green-50 hover:bg-green-100 transition-colors">
                <p className="font-semibold text-green-800">View Logs</p>
                <p className="text-xs text-green-600 mt-1">Access system audit logs</p>
              </button>
              <button className="w-full text-left p-4 rounded-xl border border-red-100 bg-red-50 hover:bg-red-100 transition-colors">
                <p className="font-semibold text-red-800">Security Settings</p>
                <p className="text-xs text-red-600 mt-1">Manage security configurations</p>
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-panel p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold mb-4 text-gray-800 flex items-center gap-2">
              <Activity className="w-5 h-5 text-gray-500" />
              Recent Admin Activities
            </h2>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-2 h-2 mt-2 rounded-full bg-blue-500"></div>
                <div>
                  <p className="text-sm font-medium text-gray-800">User account created</p>
                  <p className="text-xs text-gray-500">2 mins ago</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 mt-2 rounded-full bg-green-500"></div>
                <div>
                  <p className="text-sm font-medium text-gray-800">System backup completed</p>
                  <p className="text-xs text-gray-500">1 hour ago</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 mt-2 rounded-full bg-red-500"></div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Security patch applied</p>
                  <p className="text-xs text-gray-500">3 hours ago</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 mt-2 rounded-full bg-purple-500"></div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Database optimized</p>
                  <p className="text-xs text-gray-500">2 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="glass-panel p-8 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold mb-4 text-gray-800">Admin Information</h2>
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-gray-500 text-sm font-medium">Name:</span>
              <span className="text-gray-900 font-medium">{user?.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gray-500 text-sm font-medium">Email:</span>
              <span className="text-gray-900">{user?.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gray-500 text-sm font-medium">Role:</span>
              <span className="bg-red-100 text-red-800 text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider">
                {user?.role}
              </span>
            </div>
          </div>
        </div>

        {/* Info banner */}
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 flex items-start gap-3 shadow-sm">
          <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-sm">Admin Access Level</h4>
            <p className="text-xs mt-1 text-red-700">You have complete access to all system features, user management, and configurations. Use this power responsibly.</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Link to="/dashboard" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm">
            View User Dashboard
          </Link>
          <Link to="/manager" className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium shadow-sm">
            View Manager Dashboard
          </Link>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
