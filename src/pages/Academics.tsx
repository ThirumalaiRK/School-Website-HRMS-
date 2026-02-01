import React from 'react';
import { BookOpen, Calendar, Clock, Award, Users, Target } from 'lucide-react';
import scitech from '../assets/images/sci.jpg';
import cslab from '../assets/images/CS_Lab.jpg';

const Academics = () => {
  return (
    <div className="min-h-screen pt-4">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm">
            <span className="text-gray-500">Home</span>
            <span className="text-gray-400 mx-2">/</span>
            <span className="text-blue-600 font-semibold">Academics</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Academic Excellence</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive curriculum designed to nurture critical thinking, creativity, and academic achievement
          </p>
        </div>
      </section>

      {/* Curriculum Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">Our Curriculum</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                level: "Primary (Pre-KG to V)",
                focus: "Foundation Building",
                subjects: ["English", "Mathematics", "Science", "Social Studies", "Tamil", "Art & Craft", "Physical Education"],
                color: "bg-green-500"
              },
              {
                level: "Middle School (VI to VIII)",
                focus: "Skill Development",
                subjects: ["English", "Mathematics", "Science", "Social Studies", "Tamil", "Computer Science", "Art Education"],
                color: "bg-blue-500"
              },
              {
                level: "High School (IX to XII)",
                focus: "Specialization",
                subjects: ["Biology", "Computeer Science", "Computer Applications", "Business Maths", "Employability Skills"],
                color: "bg-purple-500"
              }
            ].map((level, index) => (
              <div key={index} className="bg-white border rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className={`${level.color} text-white p-6`}>
                  <h3 className="text-2xl font-bold mb-2">{level.level}</h3>
                  <p className="text-opacity-90">{level.focus}</p>
                </div>
                <div className="p-6">
                  <h4 className="font-semibold text-blue-900 mb-4">Key Subjects:</h4>
                  <ul className="space-y-2">
                    {level.subjects.map((subject, idx) => (
                      <li key={idx} className="flex items-center">
                        <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                        <span className="text-gray-700">{subject}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">Academic Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <BookOpen className="h-8 w-8 text-blue-600" />,
                title: "Samacher Kalvi",
                description: "Following the comprehensive Samacher syllabus with regular updates and best practices"
              },
              {
                icon: <Users className="h-8 w-8 text-green-600" />,
                title: "Small Class Sizes",
                description: "Maximum 30 students per class ensuring personalized attention and better learning"
              },
              {
                icon: <Target className="h-8 w-8 text-purple-600" />,
                title: "Skill-Based Learning",
                description: "Focus on critical thinking, problem-solving, and practical application of knowledge"
              },
              {
                icon: <Award className="h-8 w-8 text-amber-600" />,
                title: "Regular Assessments",
                description: "Continuous evaluation through tests, projects, and practical examinations"
              },
              {
                icon: <Clock className="h-8 w-8 text-red-600" />,
                title: "Flexible Timings",
                description: "Multiple shifts and extended hours to accommodate different needs"
              },
              {
                icon: <Calendar className="h-8 w-8 text-indigo-600" />,
                title: "Academic Planning",
                description: "Well-structured academic calendar with clear schedules and milestones"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-gray-100 p-3 rounded-full mr-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-blue-900">{feature.title}</h3>
                </div>
                <p className="text-gray-700">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Programs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">Co-currricular Activites & Clubs</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              
              {
                title: "Science Innovation Lab",
                description: "Hands-on experiments and research projects for science enthusiasts",
                image: scitech,
                features: ["Project-Based Learning", "Research Skills", "Innovation Focus"]
              },
             
              {
                title: "Digital Literacy Initiative",
                description: "Computer science and technology integration across all grades",
                image:  cslab ,
                features: ["Coding Skills", "Digital Tools", "Tech Integration"]
              }
            ].map((program, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-blue-900 mb-3">{program.title}</h3>
                  <p className="text-gray-700 mb-4">{program.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {program.features && program.features.map((feature, idx) => (
                      <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Calendar */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">Academic Calendar 2025-26</h2>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
              {[
                { term: "First Term", period: "June - August", exams: "Mid-Aug", color: "bg-blue-50 border-blue-200" },
                { term: "Second Term", period: "September - December", exams: "Mid-Dec", color: "bg-green-50 border-green-200" },
                { term: "Third Term", period: "January - March", exams: "Mid-March", color: "bg-purple-50 border-purple-200" }
              ].map((term, index) => (
                <div key={index} className={`p-6 border-2 ${term.color}`}>
                  <h3 className="text-xl font-bold text-blue-900 mb-3">{term.term}</h3>
                  <p className="text-gray-700 mb-2"><strong>Duration:</strong> {term.period}</p>
                  <p className="text-gray-700"><strong>Exams:</strong> {term.exams}</p>
                </div>
              ))}
            </div>
            <div className="p-6 bg-amber-50 border-t-2 border-amber-200">
              <h4 className="text-lg font-bold text-blue-900 mb-3">Important Dates</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-700"><strong>School fest:</strong> October 07, 2025</p>
                  <p className="text-gray-700"><strong>II Mid Term Day:</strong> November 06, 2025</p>
                </div>
                <div>
                  <p className="text-gray-700"><strong>Sports Day:</strong> November 27, 2025</p>
                  <p className="text-gray-700"><strong>III Mid Term Exams:</strong> February 03, 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;