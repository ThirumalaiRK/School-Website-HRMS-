import React from 'react';
import { GraduationCap, Award, BookOpen, Users } from 'lucide-react';
import staffs from '../assets/images/staffs.jpg';
import boy from '../assets/images/001.jpg';
import chelab from '../assets/images/che_lab.jpg';
import biolab from '../assets/images/lab.jpg';
import { Link } from 'react-router-dom';

const Faculty = () => {
  return (
    <div className="min-h-screen pt-4">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm">
            <span className="text-gray-500">Home</span>
            <span className="text-gray-400 mx-2">/</span>
            <span className="text-blue-600 font-semibold">Faculty</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Faculty</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Dedicated educators committed to nurturing young minds and fostering academic excellence
          </p>
        </div>
      </section>

      {/* Faculty Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: <Users className="h-8 w-8 text-blue-600" />, number: "45+", label: "Expert Faculty" },
              { icon: <GraduationCap className="h-8 w-8 text-green-600" />, number: "85%", label: "Post Graduates" },
              { icon: <Award className="h-8 w-8 text-amber-600" />, number: "10+", label: "Years Avg Experience" },
              { icon: <BookOpen className="h-8 w-8 text-purple-600" />, number: "12", label: "Departments"}
            ].map((stat, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex justify-center mb-4">{stat.icon}</div>
                <h3 className="text-3xl font-bold text-blue-900 mb-2">{stat.number}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Development */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">Professional Development</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Continuous Learning & Growth</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Our faculty members are committed to continuous professional development to stay updated 
                with the latest educational methodologies, technology integration, and subject matter expertise.
              </p>
              <div className="space-y-4">
                {[
                  "Regular workshops and training sessions",
                  "Subject-specific conferences and seminars",
                  "Technology integration training",
                  "Pedagogical skill enhancement programs",
                  "Research and publication opportunities",
                  "Collaborative learning initiatives"
                ].map((item, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-4"></div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src={boy}
                alt="Faculty training"
                className="rounded-lg shadow-lg"
              />
              <img
                src={staffs}
                alt="Workshop session"
                className="rounded-lg shadow-lg"
              />
              <img
                src = {chelab}
                alt="Technology training"
                className="rounded-lg shadow-lg"
              />
              <img
                src= {biolab}
                alt="Faculty collaboration"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Team */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Join Our Team</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Are you passionate about education and making a difference in young lives? 
            We're always looking for dedicated educators to join our team.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <GraduationCap className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Career Growth</h3>
              <p className="text-blue-100">Opportunities for professional development and career advancement</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <Users className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Collaborative Environment</h3>
              <p className="text-blue-100">Work with a supportive team of experienced educators</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <Award className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Recognition & Rewards</h3>
              <p className="text-blue-100">Competitive compensation and recognition for excellence</p>
            </div>
          </div>
          <Link to="/contact">
          <button className="bg-amber-500 hover:bg-amber-600 text-blue-900 px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
            Contact US
          </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Faculty;