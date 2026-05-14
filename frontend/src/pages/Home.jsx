import { Link } from 'react-router-dom';
import { Shield, Lock, Users, Zap } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center gradient-bg text-white px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Shield className="w-24 h-24 mx-auto opacity-90" />
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
            Secure Authentication <br />
            <span className="text-indigo-200">Made Simple</span>
          </h1>
          <p className="text-xl md:text-2xl text-indigo-100 max-w-2xl mx-auto">
            A complete production-ready MERN stack application with role-based access control, JWT authentication, and a modern UI.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link to="/register" className="w-full sm:w-auto bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-gray-50 transition-all transform hover:scale-105">
              Get Started
            </Link>
            <Link to="/login" className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-primary transition-all">
              Login to Account
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Enterprise-Grade Security Features</h2>
            <p className="mt-4 text-xl text-gray-600">Everything you need to secure your application.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-panel p-8 text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-indigo-100 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Lock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">JWT Authentication</h3>
              <p className="text-gray-600">Stateless and secure JSON Web Tokens for robust session management and API protection.</p>
            </div>
            
            <div className="glass-panel p-8 text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">Role-Based Access</h3>
              <p className="text-gray-600">Granular access control with defined roles for Users, Managers, and Administrators.</p>
            </div>
            
            <div className="glass-panel p-8 text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">Modern Stack</h3>
              <p className="text-gray-600">Built with MongoDB, Express, React, Node.js, and styled beautifully with Tailwind CSS.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
