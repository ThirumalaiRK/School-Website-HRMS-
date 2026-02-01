import React from 'react';
import { Trophy, Music, /*Palette,*/ Users, /*Star, Camera*/ } from 'lucide-react';
import trophy from '../assets/images/trophy.jpeg';
import hurdles from '../assets/images/hurdles.jpeg';
import relley from '../assets/images/relley.jpeg';
import biolab from '../assets/images/lab.jpg';
import bharatham from '../assets/images/Bharatham.jpg';
import silambam from '../assets/images/silambam.jpg';
import antiDrug from '../assets/images/anti-drug.jpeg';
const StudentLife = () => {
  return (
    <div className="min-h-screen pt-4">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm">
            <span className="text-gray-500">Home</span>
            <span className="text-gray-400 mx-2">/</span>
            <span className="text-blue-600 font-semibold">Student Life</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Student Life</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Beyond academics - discover a vibrant community of learning, growth, and lifelong friendships
          </p>
        </div>
      </section>

      {/* Activities Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">Co-Curricular Activities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Trophy className="h-12 w-12 text-amber-500" />,
                title: "Sports & Athletics",
                description: " Karate, Silambam, Cricket, Football and more",
                image: silambam
              },
               {
                icon: <Users className="h-12 w-12 text-green-500" />,
                title: "Clubs & Organizations",
                description: "Tamil Mandram, English Club, Fine Arts Club",
                image: antiDrug
              },
              {
                icon: <Music className="h-12 w-12 text-purple-500" />,
                title: "Music & Dance",
                description: "Band, Parai, classical and folk dance",
                image: bharatham
              },
            ].map((activity, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    {activity.icon}
                    <h3 className="text-xl font-bold text-blue-900 ml-3">{activity.title}</h3>
                  </div>
                  <p className="text-gray-700">{activity.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sports Facilities */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">Sports Facilities</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-blue-900 mb-6">World-Class Sports Infrastructure</h3>
              <div className="space-y-4">
                {[
                  
                  "Professional Football & Cricket Grounds",
                  "Basketball & Volleyball Courts",
                  "Athletic Track & Field Events Area",
                  "Table Tennis & Badminton Halls",
                 
                ].map((facility, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-3 h-3 bg-amber-500 rounded-full mr-4"></div>
                    <span className="text-gray-700 text-lg">{facility}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                <h4 className="text-lg font-bold text-blue-900 mb-3">Sports Achievements</h4>
                <p className="text-gray-700">
                  Our students have won numerous district and state-level championships in various sports, 
                  with many representing at national competitions.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src={trophy}
                alt="Trophy"
                className="rounded-lg shadow-lg"
              />
              <img
                src={hurdles}
                alt="Hurdles"
                className="rounded-lg shadow-lg"
              />
              <img
                src={relley}
                alt="Relley Race"
                className="rounded-lg shadow-lg"
              />
              <img
                src={biolab}
                alt="Football ground"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Student Achievements */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">Students Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                achievement: "U11 Football Tournament",
                position: "Third",
                student: "",
                year: "2024"
              },
               {
                achievement: "KPR Trophy Football",
                position: "Runners",
                student: "",
                year: "2022"
              },
              {
                achievement: "Talentica Season II",
                position: "Winners",
                student: "",
                year: "2022"
              },
              {
                achievement: "Football District Championship",
                position: "Winners",
                student: "",
                year: "2018"
              },
                
            ].map((achievement, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg text-center">
                <div className="bg-amber-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-blue-900 mb-2">{achievement.achievement}</h3>
                <p className="text-amber-600 font-semibold mb-2">{achievement.position}</p>
                <p className="text-gray-700 text-sm mb-1">{achievement.student}</p>
                <p className="text-gray-500 text-xs">{achievement.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Calendar */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12"> Events</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              
              {
                event: "Teacher's Meeting",
                date: "June 17, 2025",
                time: "10:00 AM - 3:00 PM",
                venue: "Auditorium",
                description: "A dedicated time for our faculty to collaborate, share insights, and discuss strategies to enhance student learning. This meeting is an essential part of our commitment to professional development and fostering a supportive, innovative educational environment for our students."
              },
              {
                event: "Tamil Ilakiya Mandram ",
                date: "July 15, 2025",
                time: "9:00 AM - 12:00 PM",
                venue: "Auditorium",
                description: "It aims to foster a deep appreciation for the Tamil language, literature, and culture among students while also enhancing their public speaking and creative skills. "
              },
              {
                event: "Annual Sports Meet",
                date: "November 27, 2025",
                time: "10:00 AM - 4:00 PM",
                venue: "School Ground",
                description: "A day of teamwork, sportsmanship, and athletic fun at our annual Sports Day! Students will have the chance to compete in a variety of track and field events, showcasing their talents and school spirit."
              },
              {
                event: "Kinder Garden Graduation",
                date: "March 28, 2026",
                time: "11:00 AM - 2:00 PM",
                venue: "Auditorium",
                description: "A day of celebration and recognition for the students who have completed their Kinder Garden program. It is a moment of pride and recognition for the hard work, dedication, and skills displayed by our Kinder Garden students."
              }
            ].map((event, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-blue-900">{event.event}</h3>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {event.date}
                  </span>
                </div>
                <div className="space-y-2 mb-4">
                  <p className="text-gray-600"><strong>Time:</strong> {event.time}</p>
                  <p className="text-gray-600"><strong>Venue:</strong> {event.venue}</p>
                </div>
                <p className="text-gray-700">{event.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">What Our Students Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote: "Holy Rosary has given me the confidence to pursue my dreams. The teachers are supportive and the environment is perfect for learning.",
                student: "Santhosh",
                grade: "Grade XII",
               
              },
              {
                quote: "I love the sports facilities here. Being part of the school cricket team has been an amazing experience that taught me teamwork.",
                student: "Gopi",
                grade: "Grade X",
                
              },
              {
                quote: "The cultural programs and competitions have helped me discover my passion for music and dance. I'm grateful for all the opportunities.",
                student: "Thirumalai",
                grade: "Grade XI",
                
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
                <p className="text-blue-100 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center">
                 
                  <div>
                    <h4 className="font-semibold">{testimonial.student}</h4>
                    <p className="text-blue-200 text-sm">{testimonial.grade}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentLife;