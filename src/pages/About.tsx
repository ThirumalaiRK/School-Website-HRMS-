import React from 'react';
import { Award, Users, BookOpen, Trophy, Target, Heart, Star } from 'lucide-react';
// Images replaced with placeholders for privacy

const About = () => {
  return (
    <div className="min-h-screen pt-4">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm">
            <span className="text-gray-500">Home</span>
            <span className="text-gray-400 mx-2">/</span>
            <span className="text-blue-600 font-semibold">About Us</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">About Holy Rosary</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Excellence in education since 2007, nurturing young minds with values, knowledge, and character
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-blue-900 mb-6">Our Story</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Holy Rosary Matriculation School, located in Karumathampatti, Coimbatore, is a renowned educational institution dedicated to providing a comprehensive and enriching learning experience. Established in 2007 and managed privately, it is a co-educational school with an attached pre-primary section.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                The school follows the State Board curriculum, ensuring a well-rounded education that encompasses academic subjects, arts, and physical education. English is the medium of instruction, preparing students for future academic and professional endeavors with a global standard of education. Holy Rosary Matriculation School caters to students from early childhood through higher education levels, including primary and secondary education.

              </p>
              <p className="text-gray-700 leading-relaxed">
                The school is committed to academic excellence and fosters an inclusive and supportive environment where every student receives the attention and support needed to thrive. It boasts a team of experienced educators dedicated to providing the best possible educational experience. The campus is equipped with facilities that support both academic and extracurricular activities, including classrooms, and a library with 1750 books.

              </p>
            </div>
            <div className="relative">
              <img
                src="https://placehold.co/600x400"

                alt="School heritage"
                className="rounded-lg shadow-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-amber-500 text-blue-900 p-4 rounded-lg shadow-lg">
                <div className="text-2xl font-bold">18</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-blue-900">Our Vision</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">

                The vision is to guide students to become confident, compassionate, and responsible individuals prepared to positively impact their communities and beyond. The school envisions students who are:
                Intellectually curious and adaptable.
                Morally sensitive and ethically grounded.
                Equipped with the knowledge, skills, and attitudes to make significant contributions.

              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center mb-6">
                <div className="bg-amber-100 p-3 rounded-full mr-4">
                  <Heart className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-2xl font-bold text-blue-900">Our Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                The mission of Holy Rosary Matriculation School is to provide a holistic and student-centered education. The school aims to:
                Deliver a well-rounded curriculum that fosters intellectual, creative, and physical development.
                Cultivate a nurturing and inclusive learning environment.
                Promote academic excellence and instill a passion for lifelong learning.
                Equip students with English language proficiency to succeed globally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Star className="h-8 w-8 text-blue-600" />,
                title: "Excellence",
                description: "Striving for the highest standards in all our endeavors"
              },
              {
                icon: <Heart className="h-8 w-8 text-red-600" />,
                title: "Compassion",
                description: "Caring for others and building empathy in our community"
              },
              {
                icon: <Trophy className="h-8 w-8 text-amber-600" />,
                title: "Integrity",
                description: "Upholding honesty and moral principles in all actions"
              },
              {
                icon: <Users className="h-8 w-8 text-green-600" />,
                title: "Respect",
                description: "Valuing diversity and treating everyone with dignity"
              }
            ].map((value, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow duration-300">
                <div className="flex justify-center mb-4">
                  <div className="bg-white p-3 rounded-full shadow-md">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">The Congrigation Of Brothers Of St.Michael</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Very Rev. Bro. N. Antony Raja. Bsm",
                position: "President",
                image: "https://placehold.co/400x400"
                /*qualification: "Ph.D. in Education, 25+ years experience"?*/
              },
              {
                name: "Very Rev. Bro. Dr. D. Nazarene Raja Bsm",
                position: "Vice President",
                image: "https://placehold.co/400x400"
                /*qualification: "M.A. in English, 20+ years experience"*/
              },
              {
                name: "Rev. Bro. S. Johnson Bsm",
                position: "Secratrary",
                image: "https://placehold.co/400x400",
                /*qualification: "M.Sc. in Mathematics, 18+ years experience"*/
              },
              {
                name: "Rev. Bro. L. John Peter Bsm",
                position: "Correspondent & Member",
                image: "https://placehold.co/400x400"
                /*qualification: "M.Sc. in Mathematics, 18+ years experience"*/
              },
              {
                name: "Rev. Bro. J. David John Bsm",
                position: "Member ",
                image: "https://placehold.co/400x400",
                /*qualification: "M.Sc. in Mathematics, 18+ years experience"*/
              }

            ].map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-blue-900 mb-2">{member.name}</h3>
                  <p className="text-amber-600 font-semibold mb-3">{member.position}</p>
                  <p className="text-gray-600 text-sm">{/*member.qualification*/}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Administration */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">School Administration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Rev. Bro. L. John Peter Bsm",
                position: "Correspondent",
                image: "https://placehold.co/400x400",
                /*qualification: "Ph.D. in Education, 25+ years experience"?*/
              },
              {
                name: "Very Rev. Bro. Dr. D. Nazarene Raja Bsm",
                position: "Administartor",
                image: "https://placehold.co/400x400",
                /*qualification: "M.A. in English, 20+ years experience"*/
              },
              {
                name: "Rev. Bro. C. Antony Rex Bsm",
                position: "Principal",
                image: "https://placehold.co/400x400",

                /*qualification: "M.Sc. in Mathematics, 18+ years experience"*/
              }


            ].map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-blue-900 mb-2">{member.name}</h3>
                  <p className="text-amber-600 font-semibold mb-3">{member.position}</p>
                  <p className="text-gray-600 text-sm">{/*member.qualification*/}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;