import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';
//import { Course, Teacher, Testimonial } from '../types';
import type { Course, Teacher, Testimonial } from '../types';
export const Button: React.FC<{
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'white';
  to?: string;
  onClick?: () => void;
  className?: string;
}> = ({ children, variant = 'primary', to, onClick, className = '' }) => {
  const baseStyle = "inline-flex items-center justify-center px-8 py-3 rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-brand-600 text-white hover:bg-brand-700 hover:shadow-lg shadow-brand-500/30 focus:ring-brand-500",
    outline: "border-2 border-brand-600 text-brand-600 hover:bg-brand-50 focus:ring-brand-500",
    white: "bg-white text-brand-900 hover:bg-gray-100 shadow-lg focus:ring-white",
  };

  const combinedClass = `${baseStyle} ${variants[variant]} ${className}`;

  if (to) {
    return <Link to={to} className={combinedClass}>{children}</Link>;
  }
  return <button onClick={onClick} className={combinedClass}>{children}</button>;
};

export const SectionTitle: React.FC<{ title: string; subtitle?: string; centered?: boolean }> = ({ title, subtitle, centered = false }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{title}</h2>
    {subtitle && <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

export const CourseCard: React.FC<{ course: Course }> = ({ course }) => (
  <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow flex flex-col h-full group">
    <div className="relative h-48 overflow-hidden">
      <img 
        src={course.image} 
        alt={course.title} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
      />
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-800 uppercase tracking-wide">
        {course.level}
      </div>
    </div>
    <div className="p-6 flex-1 flex flex-col">
      <h3 className="text-xl font-bold text-slate-900 mb-2">{course.title}</h3>
      <p className="text-gray-600 mb-4 text-sm flex-1">{course.description}</p>
      
      <div className="space-y-2 mb-6">
        {course.features.slice(0, 3).map((feature, idx) => (
          <div key={idx} className="flex items-center text-sm text-gray-500">
            <CheckCircle size={16} className="text-green-500 mr-2 shrink-0" />
            <span>{feature}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
        <span className="font-bold text-brand-700">{course.price}</span>
        <Link to="/contact" className="text-sm font-semibold text-brand-600 flex items-center hover:text-brand-800">
          Enroll <ArrowRight size={16} className="ml-1" />
        </Link>
      </div>
    </div>
  </div>
);

export const TeacherCard: React.FC<{ teacher: Teacher }> = ({ teacher }) => (
  <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 text-center hover:shadow-lg transition-shadow">
    <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 border-brand-50">
      <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover" />
    </div>
    <h3 className="text-lg font-bold text-slate-900">{teacher.name}</h3>
    <p className="text-brand-600 font-medium text-sm mb-2">{teacher.role}</p>
    
    <div className="flex justify-center items-center gap-2 mb-3">
      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-semibold">
        Exp: {teacher.experience}
      </span>
      {teacher.ieltsScore && (
         <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-semibold">
         IELTS: {teacher.ieltsScore}
       </span>
      )}
    </div>
    <p className="text-gray-500 text-sm line-clamp-2">{teacher.bio}</p>
  </div>
);

export const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="bg-gray-50 p-6 rounded-2xl relative">
    <div className="flex items-center gap-4 mb-4">
      <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
      <div>
        <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
        <p className="text-xs text-gray-500">{testimonial.role}</p>
      </div>
      <div className="ml-auto bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-sm font-bold">
        {testimonial.result}
      </div>
    </div>
    <div className="flex text-yellow-400 mb-2">
      {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
    </div>
    <p className="text-gray-600 text-sm italic">"{testimonial.comment}"</p>
  </div>
);