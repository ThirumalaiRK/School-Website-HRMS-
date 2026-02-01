import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/admin/ProtectedRoute';
import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import StudentLife from './pages/StudentLife';
import Faculty from './pages/Faculty';
import Contact from './pages/Contact';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import StudentManagement from './pages/admin/StudentManagement';
import MediaLibrary from './pages/admin/MediaLibrary';
import AnnouncementManagement from './pages/admin/AnnouncementManagement';
import ScrollToTop from './components/ScrollToTop';
import Gallery from './pages/Gallery';

function App() {
  return (
    <Router>
       <ScrollToTop />
      <div className="min-h-screen bg-white">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <>
              <Header />
              <main><Home /></main>
              <Footer />
            </>
          } />
          <Route path="/about" element={
            <>
              <Header />
              <main><About /></main>
              <Footer />
            </>
          } />
          <Route path="/academics" element={
            <>
              <Header />
              <main><Academics /></main>
              <Footer />
            </>
          } />
          <Route path="/admissions" element={
            <>
              <Header />
              <main><Admissions /></main>
              <Footer />
            </>
          } />
          <Route path="/student-life" element={
            <>
              <Header />
              <main><StudentLife /></main>
              <Footer />
            </>
          } />
          <Route path="/faculty" element={
            <>
              <Header />
              <main><Faculty /></main>
              <Footer />
            </>
          } />
          <Route path="/gallery" element={
            <>
              <Header />
              <main><Gallery /></main>
              <Footer />
            </>
          } />
          <Route path="/contact" element={
            <>
              <Header />
              <main><Contact /></main>
              <Footer />
            </>
          } />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin/students" element={
            <ProtectedRoute>
              <StudentManagement />
            </ProtectedRoute>
          } />
          <Route path="/admin/media" element={
            <ProtectedRoute>
              <MediaLibrary />
            </ProtectedRoute>
          } />
          <Route path="/admin/announcements" element={
            <ProtectedRoute>
              <AnnouncementManagement />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;