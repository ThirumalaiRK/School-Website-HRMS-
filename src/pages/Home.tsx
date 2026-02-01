import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Users, Trophy, BookOpen, Star, ChevronLeft, ChevronRight, Play } from 'lucide-react';
// Images replaced with placeholders

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "Excellence in Education Since 2007",
      subtitle: "Nurturing Young Minds with Values, Knowledge & Character",
      image: "https://placehold.co/1920x1080"
    },
    {
      title: "",
      subtitle: "Modern Classrooms, Advanced Labs & Sports Facilities",
      image: "https://placehold.co/1920x1080"
    },
    {
      title: "",
      // video: intro // Video removed
      image: "https://placehold.co/1920x1080"
    },


  ];


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);



  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroSlides[currentSlide].image}
            alt="School"
            className="w-full h-full object-cover transition-opacity duration-1000"
          />
          <div className="absolute inset-0 bg-blue-900 bg-opacity-60"></div>
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            {heroSlides[currentSlide].title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            {heroSlides[currentSlide].subtitle}
          </p>

          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/admissions"
              className="bg-amber-500 hover:bg-amber-600 text-blue-900 px-8 py-4 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center"
            >
              Apply Now <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>

        {/* Slide Navigation */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-300"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-300"
        >
          <ChevronRight size={24} />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-amber-500' : 'bg-white bg-opacity-50'
                }`}
            />
          ))}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-3xl font-bold text-blue-900 mb-2">800+</h3>
              <p className="text-gray-600">Students</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-3xl font-bold text-blue-900 mb-2">45+</h3>
              <p className="text-gray-600">Faculty</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-3xl font-bold text-blue-900 mb-2">100%</h3>
              <p className="text-gray-600">Pass Rate</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-3xl font-bold text-blue-900 mb-2">18</h3>
              <p className="text-gray-600">Years Legacy</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-blue-900 mb-6">
                About Holy Rosary Matriculation School
              </h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Holy Rosary Matriculation School, located in Karumathampatti, Coimbatore, is a renowned educational institution dedicated to providing a comprehensive and enriching learning experience. Established in 2007 and managed privately, it is a co-educational school with an attached pre-primary section.
              </p>
              <p className="text-gray-700 mb-8 leading-relaxed">
                The school follows the State Board curriculum, ensuring a well-rounded education that encompasses academic subjects, arts, and physical education. English is the medium of instruction, preparing students for future academic and professional endeavors with a global standard of education. Holy Rosary Matriculation School caters to students from early childhood through higher education levels, including primary and secondary education.
              </p>
              <Link
                to="/about"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300 inline-flex items-center"
              >
                Learn More <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
            <div className="relative">

              <img
                src="https://placehold.co/600x400"
                alt="School entrance"
                className="rounded-lg shadow-lg"
              />

            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link
              to="/admissions"
              className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <Calendar className="h-12 w-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Admissions</h3>
              <p className="text-blue-100 mb-4">Apply online for the academic year 2025-26. Simple and secure application process.</p>
              <div className="flex items-center">
                <span>Apply Now</span>
                <ArrowRight className="ml-2" size={20} />
              </div>
            </Link>

            <Link
              to="/academics"
              className="bg-gradient-to-br from-green-600 to-green-700 text-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <BookOpen className="h-12 w-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Academic Excellence</h3>
              <p className="text-green-100 mb-4">Comprehensive curriculum designed to nurture critical thinking, creativity, and academic achievement.</p>
              <div className="flex items-center">
                <span>View Academics</span>
                <ArrowRight className="ml-2" size={20} />
              </div>
            </Link>

            <Link
              to="/student-life"
              className="bg-gradient-to-br from-amber-500 to-amber-600 text-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <Users className="h-12 w-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Student Life</h3>
              <p className="text-amber-100 mb-4">Explore our vibrant campus life, activities, and student opportunities.</p>
              <div className="flex items-center">
                <span>Explore</span>
                <ArrowRight className="ml-2" size={20} />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent News & Events */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">Latest News & Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Science Exhibition 2024",
                date: "March 25, 2024",
                image: "https://images.pexels.com/photos/5427654/pexels-photo-5427654.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1",
                excerpt: "Students showcase innovative science projects and experiments in our annual exhibition."
              },
              {
                title: "Annual Sports Day",
                date: "March 15, 2024",
                image: "https://images.pexels.com/photos/8923037/pexels-photo-8923037.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1",
                excerpt: "A day filled with athletic competitions, team spirit, and celebration of sportsmanship."
              },
              {
                title: "Cultural Program",
                date: "March 10, 2024",
                image: "https://images.pexels.com/photos/8923095/pexels-photo-8923095.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1",
                excerpt: "Students perform traditional and contemporary cultural programs showcasing their talents."
              }
            ].map((event, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <p className="text-amber-600 text-sm font-semibold mb-2">{event.date}</p>
                  <h3 className="text-xl font-bold text-blue-900 mb-3">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.excerpt}</p>
                  <button className="text-blue-600 hover:text-blue-700 font-semibold flex items-center">
                    Read More <ArrowRight className="ml-1" size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;