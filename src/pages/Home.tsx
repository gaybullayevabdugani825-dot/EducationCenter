import React from 'react';
import { Users, Target, Award, PlayCircle } from 'lucide-react';
import { Button, SectionTitle, CourseCard, TeacherCard, TestimonialCard } from '../components/UIComponents';
import { COURSES, TEACHERS, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative bg-brand-900 text-white pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/90 to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <span className="inline-block py-1 px-3 rounded-full bg-brand-700 text-brand-100 text-sm font-semibold mb-6 border border-brand-600">
              #1 English Academy in City
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
              English for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
                Real Results
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg">
              Jafars Academyda IELTS va CEFR imtihonlariga professional tayyorlaning va o‘z maqsadingizga eng qisqa yo‘l bilan erishing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button to="/test" variant="white">
                <span className="mr-2">Bepul daraja aniqlash</span>
                <PlayCircle size={20} />
              </Button>
              <Button to="/courses" variant="outline" className="border-white text-white hover:bg-white/10">
                Kurslarni ko‘rish
              </Button>
            </div>
          </div>
          
          {/* Hero Image/Stats for Desktop */}
          <div className="md:w-1/2 flex justify-center md:justify-end">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 max-w-sm w-full">
              <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
                <div className="bg-green-500 p-3 rounded-lg">
                  <Award className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-2xl">7.5+</h3>
                  <p className="text-sm text-gray-300">O'rtacha IELTS natija</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-blue-500 p-3 rounded-lg">
                  <Users className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-2xl">2000+</h3>
                  <p className="text-sm text-gray-300">Bitiruvchilar</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Nega Jafars Academy?" 
            subtitle="Bizning o'quv markazimiz sifat, natija va ishonch ustiga qurilgan."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              { icon: Target, title: "Natijaga yo'naltirilgan", desc: "Har bir dars imtihon strategiyalari va real ko'nikmalarni oshirishga qaratilgan." },
              { icon: Users, title: "Professional Ustozlar", desc: "IELTS 8.0+ sertifikatiga ega va kamida 3 yil tajribali ustozlar jamoasi." },
              { icon: Award, title: "Sifat kafolati", desc: "Darslarimiz xalqaro standartlar asosida olib boriladi. Mock examlar bepul." }
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border border-slate-100 group">
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 text-brand-600 group-hover:scale-110 transition-transform">
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <SectionTitle title="Bizning Kurslar" />
            <Button to="/courses" variant="outline" className="hidden md:inline-flex mb-12">Barchasini ko'rish</Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.slice(0, 3).map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Button to="/courses" variant="outline">Barchasini ko'rish</Button>
          </div>
        </div>
      </section>

      {/* Teachers Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Bizning Jamoa" centered subtitle="Eng tajribali va talabchan ustozlar sizga ta'lim beradi." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEACHERS.slice(0, 3).map(teacher => (
              <TeacherCard key={teacher.id} teacher={teacher} />
            ))}
          </div>
        </div>
      </section>

      {/* Results & Testimonials */}
      <section className="py-20 bg-brand-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-brand-700 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/2">
               <h2 className="text-3xl font-bold mb-6">O'quvchilarimiz fikrlari</h2>
               <p className="text-blue-100 mb-8 text-lg">
                 Yuzlab o'quvchilar biz bilan o'z maqsadlariga erishishdi. Siz ham ular qatorida bo'ling.
               </p>
               <Button to="/results" variant="white" className="mb-10">Natijalarni ko'rish</Button>
               
               <div className="grid gap-6">
                 {TESTIMONIALS.map(t => (
                   <TestimonialCard key={t.id} testimonial={t} />
                 ))}
               </div>
            </div>
            
            <div className="md:w-1/2 bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 flex flex-col justify-center text-center">
              <h3 className="text-2xl font-bold mb-4">Hoziroq ro'yxatdan o'ting!</h3>
              <p className="text-gray-300 mb-8">
                Birinchi dars bepul. O'z darajangizni aniqlang va mos guruhga qo'shiling.
              </p>
              <div className="space-y-4">
                <Button to="/contact" className="w-full justify-center bg-brand-500 hover:bg-brand-400 border-none text-white">
                  Kursga yozilish
                </Button>
                <Button to="/test" variant="outline" className="w-full justify-center border-gray-500 text-gray-300 hover:bg-white/5 hover:text-white hover:border-white">
                  Online Test topshirish
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;