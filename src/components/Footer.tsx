import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Send, Phone, MapPin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-white">Jafars Academy</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Ingliz tilini professional darajada o‘rganing va o‘z maqsadingizga erishing. Bizning maqsadimiz — sizning natijangiz.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-brand-600 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-brand-600 transition-colors"><Send size={20} /></a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-brand-600 transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Sahifalar</h4>
            <ul className="space-y-3">
              <li><Link to="/courses" className="text-gray-400 hover:text-white transition-colors">Kurslar</Link></li>
              <li><Link to="/teachers" className="text-gray-400 hover:text-white transition-colors">Ustozlar</Link></li>
              <li><Link to="/results" className="text-gray-400 hover:text-white transition-colors">Natijalar</Link></li>
              <li><Link to="/test" className="text-gray-400 hover:text-white transition-colors">Daraja aniqlash</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Kurslar</h4>
            <ul className="space-y-3">
              <li><Link to="/courses" className="text-gray-400 hover:text-white transition-colors">IELTS Intensive</Link></li>
              <li><Link to="/courses" className="text-gray-400 hover:text-white transition-colors">General English (CEFR)</Link></li>
              <li><Link to="/courses" className="text-gray-400 hover:text-white transition-colors">Kids English</Link></li>
              <li><Link to="/courses" className="text-gray-400 hover:text-white transition-colors">Speaking Club</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Bog‘lanish</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="shrink-0 text-brand-500" size={20} />
                <span>Toshkent sh, Chilonzor tumani, Bunyodkor ko'chasi 42</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="shrink-0 text-brand-500" size={20} />
                <span>+998 90 123 45 67</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="shrink-0 text-brand-500" size={20} />
                <span>info@jafarsacademy.uz</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; 2024 Jafars Academy. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
             <Link to="/admin" className="hover:text-white">Admin Panel</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;