import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-amber-500 p-2 rounded-full">
                <GraduationCap className="h-6 w-6 text-blue-900" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Holy Rosary</h3>
                <p className="text-blue-200">Matriculation School</p>
              </div>
            </div>
            <p className="text-blue-200 mb-4">
              Excellence in education since 2007. Nurturing young minds with values, knowledge, and character.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Youtube size={20} />
              </a>
            </div> <br></br>
           
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
             
              <li><Link to="/about" className="text-blue-200 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/academics" className="text-blue-200 hover:text-white transition-colors">Academics</Link></li>
              <li><Link to="/admissions" className="text-blue-200 hover:text-white transition-colors">Admissions</Link></li>
              <li><Link to="/student-life" className="text-blue-200 hover:text-white transition-colors">Student Life</Link></li>
              <li><Link to="/faculty" className="text-blue-200 hover:text-white transition-colors">Faculty</Link></li>
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Academics</h4>
            <ul className="space-y-3">
              <li><span className="text-blue-200">Pre-KG to XII</span></li>
              <li><span className="text-blue-200">Samacheer Kalvi</span></li>
              <li><span className="text-blue-200">Biology</span></li>
              <li><span className="text-blue-200">Computer Science</span></li>
              <li><span className="text-blue-200">Computer Application</span></li>
              <li><span className="text-blue-200">Business Maths</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-amber-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-blue-200">
                    Kovai Main Road,<br />
                    Karumathampatti,<br />
                    Coimbatore - 641 659,<br /> 
                    Tamil Nadu, India
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-amber-500" />
                <span className="text-blue-200">88831 44900 / 88835 44900</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-amber-500" />
                <span className="text-blue-200">hrms4900@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-blue-200 text-sm">
              © 2025 Holy Rosary Matriculation School. All rights reserved.
            </p>
            <p>Website by <a href="https://speardigital.in/" target="_blank" className="text-blue-200 hover:text-white transition-colors">
              <h3 className="text-lg font-bold">Spear Digital</h3>
            </a></p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;