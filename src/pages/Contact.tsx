import React, { useState } from 'react';
import { Phone, MapPin, Mail, Send } from 'lucide-react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'solid' | 'outline' };
const Button: React.FC<ButtonProps> = ({ children, variant = 'solid', className = '', ...rest }) => (
  <button
    {...rest}
    className={`inline-flex items-center justify-center rounded-lg ${variant === 'solid' ? 'bg-brand-600 text-white hover:bg-brand-700' : 'border border-gray-300 bg-transparent text-gray-700'} ${className}`}
  >
    {children}
  </button>
);

const SectionTitle: React.FC<{ title: string; subtitle?: string; centered?: boolean }> = ({ title, subtitle, centered }) => (
  <div className={`mb-8 ${centered ? 'text-center' : ''}`}>
    <h2 className="text-3xl font-extrabold text-slate-900">{title}</h2>
    {subtitle && <p className="mt-2 text-gray-600">{subtitle}</p>}
  </div>
);

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: 'IELTS'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, send to backend here
    setTimeout(() => setSubmitted(true), 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Biz bilan bog'lanish" centered subtitle="Savollaringiz bormi? Ma'lumot qoldiring, biz sizga aloqaga chiqamiz." />

        <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
          
          {/* Contact Info Side */}
          <div className="lg:w-2/5 bg-brand-900 text-white p-10 lg:p-16 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-6">Aloqa Ma'lumotlari</h3>
              <p className="text-brand-200 mb-10 leading-relaxed">
                Ofisimizga tashrif buyuring yoki telefon orqali bog'laning. Biz har doim yordam berishga tayyormiz.
              </p>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-brand-800 p-3 rounded-lg"><MapPin size={24} /></div>
                  <div>
                    <p className="font-semibold">Manzil</p>
                    <p className="text-brand-200 text-sm">Toshkent sh, Chilonzor, Bunyodkor 42</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                   <div className="bg-brand-800 p-3 rounded-lg"><Phone size={24} /></div>
                   <div>
                    <p className="font-semibold">Telefon</p>
                    <p className="text-brand-200 text-sm">+998 90 123 45 67</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                   <div className="bg-brand-800 p-3 rounded-lg"><Mail size={24} /></div>
                   <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-brand-200 text-sm">info@jafarsacademy.uz</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="mt-12 lg:mt-0">
               {/* Map Placeholder */}
               <div className="bg-brand-800 h-40 rounded-xl flex items-center justify-center text-brand-400">
                  <span className="flex items-center gap-2"><MapPin size={16}/> Google Map Integrated Here</span>
               </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-10 lg:p-16">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Ism Familiya</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                    placeholder="Abdulloh Soliyev"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Telefon raqam</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                    placeholder="+998 90 123 45 67"
                  />
                </div>

                <div>
                  <label htmlFor="course" className="block text-sm font-medium text-gray-700 mb-1">Qaysi kursga qiziqasiz?</label>
                  <select
                    id="course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="IELTS">IELTS Intensive</option>
                    <option value="CEFR">CEFR (General English)</option>
                    <option value="KIDS">English for Kids</option>
                    <option value="Other">Boshqa</option>
                  </select>
                </div>

                <div className="pt-4">
                  <Button className="w-full justify-center py-4 text-lg">
                    Ro'yxatdan o'tish
                  </Button>
                </div>
                <p className="text-xs text-gray-500 text-center mt-4">
                  Tugmani bosish orqali siz shaxsiy ma'lumotlarni qayta ishlashga rozilik bildirasiz.
                </p>
              </form>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <Send className="text-green-600" size={36} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Arizangiz qabul qilindi!</h3>
                <p className="text-gray-600 mb-8">
                  Menejerlarimiz tez orada siz bilan bog'lanishadi.
                </p>
                <Button variant="outline" onClick={() => setSubmitted(false)}>
                  Yangi ariza yuborish
                </Button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;