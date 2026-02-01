import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  BookOpen, 
  Calendar, 
  FileText, 
  Image, 
  Bell, 
  BarChart3, 
  Settings,
  LogOut,
  Plus,
  TrendingUp,
  Clock,
  CheckCircle
} from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState<any>(null);
  const [activeSection, setActiveSection] = useState('dashboard');

  useEffect(() => {
    const authData = localStorage.getItem('adminAuth');
    if (!authData) {
      navigate('/admin/login');
      return;
    }
    setUserInfo(JSON.parse(authData));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin/login');
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 className="h-5 w-5" /> },
    { id: 'students', label: 'Students', icon: <Users className="h-5 w-5" /> },
    { id: 'courses', label: 'Courses', icon: <BookOpen className="h-5 w-5" /> },
    { id: 'calendar', label: 'Calendar', icon: <Calendar className="h-5 w-5" /> },
    { id: 'announcements', label: 'Announcements', icon: <Bell className="h-5 w-5" /> },
    { id: 'resources', label: 'Resources', icon: <FileText className="h-5 w-5" /> },
    { id: 'media', label: 'Media Library', icon: <Image className="h-5 w-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="h-5 w-5" /> },
  ];

  const stats = [
    { title: 'Total Students', value: '2,547', change: '+12%', icon: <Users className="h-8 w-8 text-blue-600" /> },
    { title: 'Active Courses', value: '48', change: '+3%', icon: <BookOpen className="h-8 w-8 text-green-600" /> },
    { title: 'Upcoming Events', value: '15', change: '+5%', icon: <Calendar className="h-8 w-8 text-purple-600" /> },
    { title: 'Announcements', value: '8', change: '+2%', icon: <Bell className="h-8 w-8 text-amber-600" /> },
  ];

  const recentActivities = [
    { action: 'New student enrolled', user: 'Priya Sharma', time: '2 hours ago', type: 'student' },
    { action: 'Course content updated', user: 'Dr. Kumar', time: '4 hours ago', type: 'course' },
    { action: 'Announcement published', user: 'Admin', time: '6 hours ago', type: 'announcement' },
    { action: 'Assignment submitted', user: 'Ravi Patel', time: '8 hours ago', type: 'assignment' },
  ];

  if (!userInfo) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-blue-900">Admin Panel</h2>
          <p className="text-sm text-gray-600">Welcome, {userInfo.username}</p>
        </div>
        
        <nav className="mt-6">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-blue-50 transition-colors duration-200 ${
                activeSection === item.id ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600' : 'text-gray-700'
              }`}
            >
              {item.icon}
              <span className="ml-3">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-64 p-6 border-t">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
          >
            <LogOut className="h-5 w-5" />
            <span className="ml-3">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900 capitalize">{activeSection}</h1>
            <div className="flex items-center space-x-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors duration-200">
                <Plus className="h-4 w-4 mr-2" />
                Add New
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        {activeSection === 'dashboard' && (
          <div className="p-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{stat.title}</p>
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        <span className="text-sm text-green-500">{stat.change}</span>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-full">
                      {stat.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="bg-blue-100 p-2 rounded-full">
                          <Clock className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">{activity.action}</p>
                          <p className="text-xs text-gray-500">by {activity.user} • {activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b">
                  <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Add Student', icon: <Users className="h-5 w-5" />, color: 'bg-blue-500' },
                      { label: 'Create Course', icon: <BookOpen className="h-5 w-5" />, color: 'bg-green-500' },
                      { label: 'Schedule Event', icon: <Calendar className="h-5 w-5" />, color: 'bg-purple-500' },
                      { label: 'Send Notice', icon: <Bell className="h-5 w-5" />, color: 'bg-amber-500' },
                    ].map((action, index) => (
                      <button
                        key={index}
                        className={`${action.color} hover:opacity-90 text-white p-4 rounded-lg flex flex-col items-center space-y-2 transition-opacity duration-200`}
                      >
                        {action.icon}
                        <span className="text-sm font-medium">{action.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other sections placeholder */}
        {activeSection !== 'dashboard' && (
          <div className="p-6">
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {menuItems.find(item => item.id === activeSection)?.label} Module
              </h3>
              <p className="text-gray-600 mb-6">
                This section is under development. Full CRUD functionality will be available here.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors duration-200">
                Coming Soon
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;