import React from 'react';
import { TEACHERS } from '../constants';
import { SectionTitle, TeacherCard } from '../components/UIComponents';

const Teachers: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Bizning Ustozlar" 
          subtitle="Jafars Academyda darslar xalqaro sertifikatga ega (IELTS 7.5+) va katta tajribali ustozlar tomonidan olib boriladi."
          centered
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
          {TEACHERS.map((teacher) => (
            <TeacherCard key={teacher.id} teacher={teacher} />
          ))}
        </div>
        
        {/* Recruitment CTA */}
        <div className="mt-24 text-center bg-brand-50 rounded-2xl p-10">
          <h3 className="text-2xl font-bold text-brand-900 mb-3">Jamoamizga qo'shilmoqchimisiz?</h3>
          <p className="text-brand-700 mb-8 max-w-2xl mx-auto">
            Agar siz ham ingliz tilini o'rgatishga ishtiyoqmand bo'lsangiz va yuqori darajaga ega bo'lsangiz, biz bilan bog'laning.
          </p>
          <a href="mailto:jobs@jafarsacademy.uz" className="inline-flex items-center justify-center px-6 py-3 border border-brand-600 text-base font-medium rounded-md text-brand-600 bg-transparent hover:bg-brand-100 transition-colors">
            CV yuborish
          </a>
        </div>
      </div>
    </div>
  );
};

export default Teachers;