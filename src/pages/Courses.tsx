import React from 'react';
import { COURSES } from '../constants';
import { CourseCard, SectionTitle } from '../components/UIComponents';

const Courses: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Bizning Kurslar" 
          subtitle="Sizning darajangiz va maqsadingizga mos keladigan professional kurslar."
          centered
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {COURSES.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        <div className="mt-20 bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Qaysi kursni tanlashni bilmayapsizmi?</h3>
          <p className="text-gray-600 mb-6">
            Bizning bepul daraja aniqlash testimizni ishlang yoki mutaxassislarimiz bilan bog'lanib bepul konsultatsiya oling.
          </p>
          <div className="flex flex-wrap gap-4">
             <a href="/#/test" className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-600 hover:bg-brand-700">
               Test topshirish
             </a>
             <a href="/#/contact" className="inline-flex justify-center items-center px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
               Konsultatsiya olish
             </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;