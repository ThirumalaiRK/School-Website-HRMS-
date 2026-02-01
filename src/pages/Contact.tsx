import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    // Map Google Form entry IDs to formData keys
    const entryIdToKey: { [key: string]: string } = {
      'entry.590261238': 'name',
      'entry.1890084386': 'email', 
      'entry.34598790': 'phone',
      'entry.856398271': 'subject',
      'entry.122032356': 'message'
    };

    // Fallback to e.target.name if mapping fails (for direct formData keys)
    const formDataKey = entryIdToKey[e.target.name] || e.target.name;
    console.log('Changed:', formDataKey, e.target.value); 
    if (formDataKey in formData) {
      setFormData({
        ...formData,
        [formDataKey]: e.target.value
      });
    }
  };


  const handleSubmit = async (e: React.FormEvent) => {
  console.log('Selected subject:', formData.subject);
    e.preventDefault();
    // Validate required fields
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Please fill in all required fields.');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Prepare data for Google Forms
    const googleFormUrl =
      'https://docs.google.com/forms/d/e/1FAIpQLSfBDsTZ2zcIS_oZ1CuexeHIiLD03FIb9NEGVVeQzyhQUmvQiQ/formResponse';
    const formBody = new URLSearchParams({
      'entry.590261238': formData.name,
      'entry.1890084386': formData.email,
      'entry.34598790': formData.phone,
      'entry.856398271': formData.subject,
      'entry.122032356': formData.message,
    });

    try {
      const response = await fetch(googleFormUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString(),
      });
      // Google Forms always returns opaque response with no-cors, so just show success
  setShowPopup(true);
  setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      alert('There was an error sending your message. Please try again later.');
    }
  };

  return (
    <div className="min-h-screen pt-4">
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-sm w-full text-center">
            <h3 className="text-xl font-bold mb-4 text-blue-700">Submitted!</h3>
            <p className="mb-6 text-gray-700">Your message has been sent successfully.<br/>We will get back to you soon.</p>
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
              onClick={() => setShowPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm">
            <span className="text-gray-500">Home</span>
            <span className="text-gray-400 mx-2">/</span>
            <span className="text-blue-600 font-semibold">Contact</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Get in touch with us for admissions, inquiries, or any assistance you need
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-8">Send us a Message</h2>
              <form 
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="entry.590261238"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="entry.1890084386"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="entry.34598790"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <select
                      name="entry.856398271"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Subject</option>
                      <option value="Admissions Enquiry">Admissions Enquiry</option>
                      <option value="Academic Information">Academic Information</option>
                      <option value="Fee Information">Fee Information</option>
                      <option value="Transportation">Transportation</option>
                      <option value="Careers">Careers</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="entry.122032356"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your message"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center"
                
                >
                  <Send className="mr-2" size={20} />
                  Send Message
                </button>
              </form>
              
              {/* Hidden iframe to capture form submission */}
              <iframe 
                name="hidden-iframe" 
                style={{ display: 'none' }}
                title="Hidden iframe for form submission"
              ></iframe>
              
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-8">Get in Touch</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-blue-900 mb-2">Address</h3>
                    <p className="text-gray-700">
                      Kovai Main Road,<br />
                      Karumathampatti,<br />
                      Coimbatore - 641 659,<br />
                      Tamil Nadu, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Phone className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-blue-900 mb-2">Phone</h3>
                    <p className="text-gray-700">
                      Main Office: 88831 44900  <br />
                      Admissions: 88835 44900<br />
                      
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <Mail className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-blue-900 mb-2">Email</h3>
                    <p className="text-gray-700">
                      General: hrms4900@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <Clock className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-blue-900 mb-2">Office Hours</h3>
                    <p className="text-gray-700">
                      Monday - Saturday: 9:00 AM - 1:00 PM & 2:00 PM - 4:30 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
      
              {/* Emergency Contacts 
              <div className="mt-8 p-6 bg-red-50 rounded-lg border border-red-200">
                <h3 className="text-lg font-semibold text-red-900 mb-3">Emergency Contacts</h3>
                <div className="space-y-2 text-sm">
                  <p className="text-red-700">Medical Emergency: +91 422 123 4570</p>
                  <p className="text-red-700">Security: +91 422 123 4571</p>
                  <p className="text-red-700">Transport: +91 422 123 4572</p>
                </div>
              </div>*/}
            </div>
          </div>
        </div>
       </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">Find Us</h2>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="aspect-w-16 aspect-h-9 h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.0861127724675!2d77.17303017509336!3d11.106959889062596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8ffcbbf34919f%3A0xe4f341d7931cb61!2sHoly%20Rosary%20Matriculation%20Hr.Sec%20school!5e0!3m2!1sen!2sin!4v1754291351613!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Holy Rosary Matriculation School Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Transport Routes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Transport Routes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
  {
    route: "Bus 2  ",
    trip1: ["J J Nagar Paramasivampalayam"],
  },
  {
    route: "Bus 3  ",
    trip1: ["Sellappavpalayam (Samalapuram)"],
    trip2: ["Thanneer Pandhal"],
  },
  {
    route: "Bus 4",
    trip1: ["Anna nagar kaniyur"],
    trip2: ["Elachipalayam"],
  },
  {
    route: "Bus 5 ",
    trip1: ["Kollupalayam"], 
  },
  {
    route: "Bus 6",
    mrng: ["Thekkalur"],
    evng: ["Kaduvettipalayam"],
  },
  {
    route: "Bus 7",
    trip1: ["kollupalayam"],
    trip2: ["Senthil Nagar"],
  },
  {
    route: "Bus 8",
    trip1: [" Vagarayampalayam"],
  }
].map((route, index) => (
  <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
    <h3 className="text-lg font-bold text-blue-900 mb-3">{route.route}</h3>
    
    {/* Only show if trip1 exists */}
    {route.trip1 && (
      <div className="space-y-2 mb-4">
        <p className="text-sm text-gray-600"><strong>1st trip:</strong></p>
        <ul className="text-sm text-gray-700 space-y-1">
          {route.trip1.map((trip1, idx) => (
            <li key={idx} className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              {trip1}
            </li>
          ))}
        </ul>
      </div>
    )}

    {/* Only show if trip2 exists */}
    {route.trip2 && (
      <div className="space-y-2 mb-4">
        <p className="text-sm text-gray-600"><strong>2nd trip:</strong></p>
        <ul className="text-sm text-gray-700 space-y-1">
          {route.trip2.map((trip2, idx) => (
            <li key={idx} className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              {trip2}
            </li>
          ))}
        </ul>
      </div>
    )}

    {/* Only show if mrng exists */}
    {route.mrng && (
      <div className="space-y-2 mb-4">
        <p className="text-sm text-gray-600"><strong>Morning:</strong></p>
        <ul className="text-sm text-gray-700 space-y-1">
          {route.mrng.map((mrng, idx) => (
            <li key={idx} className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              {mrng}
            </li>
          ))}
        </ul>
      </div>
    )}

    {/* Only show if evng exists */}
    {route.evng && (
      <div className="space-y-2 mb-4">
        <p className="text-sm text-gray-600"><strong>Evening:</strong></p>
        <ul className="text-sm text-gray-700 space-y-1">
          {route.evng.map((evng, idx) => (
            <li key={idx} className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              {evng}
            </li>
          ))}
        </ul>
      </div>
    )}
  </div>
))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                question: "What are the school timings?",
                answer: "School timings are from 9:00 AM to 3:30 PM for all grades. Pre-primary classes end at 12:30 PM."
              },
              {
                question: "Is transportation facility available?",
                answer: "Yes, we provide safe and reliable transportation covering all major areas of Coimbatore with trained drivers and attendants."
              },
              {
                question: "What is the admission process?",
                answer: "The admission process includes filling the online application, document submission, parent-student interaction, and fee payment upon confirmation."
              },
              {
                question: "Are there any scholarship programs?",
                answer: "Yes, we offer merit-based scholarships and financial assistance for deserving students. Please contact the admissions office for details."
              },
              {
                question: "What extracurricular activities are available?",
                answer: "We offer a wide range of activities including sports, music, dance, art, science clubs, and various competitions throughout the year."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-3 flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  {faq.question}
                </h3>
                <p className="text-gray-700 pl-7">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;