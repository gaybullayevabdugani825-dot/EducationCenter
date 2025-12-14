import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { SectionTitle, TestimonialCard } from '../components/UIComponents';
import { TESTIMONIALS } from '../constants';
import { TrendingUp, Award, CheckCircle } from 'lucide-react';

const ieltsData = [
  { score: '5.5', students: 10 },
  { score: '6.0', students: 35 },
  { score: '6.5', students: 60 },
  { score: '7.0', students: 45 },
  { score: '7.5', students: 25 },
  { score: '8.0+', students: 8 },
];

const Results: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Bizning Natijalar" 
          subtitle="Raqamlar yolg'on gapirmaydi. Bizning o'quvchilarimiz erishgan yutuqlar."
          centered
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100 flex items-center gap-4">
             <div className="bg-blue-200 p-4 rounded-xl text-blue-700">
               <Award size={32} />
             </div>
             <div>
               <h4 className="text-3xl font-bold text-slate-900">85%</h4>
               <p className="text-gray-600">IELTS 6.5+ olganlar</p>
             </div>
          </div>
          <div className="bg-green-50 p-8 rounded-2xl border border-green-100 flex items-center gap-4">
             <div className="bg-green-200 p-4 rounded-xl text-green-700">
               <CheckCircle size={32} />
             </div>
             <div>
               <h4 className="text-3xl font-bold text-slate-900">98%</h4>
               <p className="text-gray-600">Imtihondan o'tish</p>
             </div>
          </div>
          <div className="bg-purple-50 p-8 rounded-2xl border border-purple-100 flex items-center gap-4">
             <div className="bg-purple-200 p-4 rounded-xl text-purple-700">
               <TrendingUp size={32} />
             </div>
             <div>
               <h4 className="text-3xl font-bold text-slate-900">2.5 Oy</h4>
               <p className="text-gray-600">O'rtacha davomiylik</p>
             </div>
          </div>
        </div>

        {/* Chart Section */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">IELTS Natijalar Statistikasi</h3>
            <p className="text-gray-500">O'tgan yildagi o'quvchilarimiz ko'rsatkichlari</p>
          </div>
          
          <div className="h-[400px] w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ieltsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="score" axisLine={false} tickLine={false} label={{ value: 'Band Score', position: 'insideBottom', offset: -5 }} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="students" radius={[6, 6, 0, 0]}>
                  {ieltsData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={index > 2 ? '#2563eb' : '#93c5fd'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {TESTIMONIALS.map(t => (
             <TestimonialCard key={t.id} testimonial={t} />
           ))}
        </div>

      </div>
    </div>
  );
};

export default Results;