import React from 'react';
import { MOCK_LEADS } from '../constants';
import { User, Phone, CheckCircle, Clock } from 'lucide-react';

const Admin: React.FC = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <div className="bg-white px-4 py-2 rounded-lg shadow-sm text-sm font-medium text-gray-600">
            Admin User
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
             <p className="text-gray-500 text-sm font-medium">Yangi Arizalar</p>
             <h3 className="text-3xl font-bold text-slate-900 mt-2">12</h3>
           </div>
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
             <p className="text-gray-500 text-sm font-medium">Faol O'quvchilar</p>
             <h3 className="text-3xl font-bold text-slate-900 mt-2">156</h3>
           </div>
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
             <p className="text-gray-500 text-sm font-medium">Jami O'qituvchilar</p>
             <h3 className="text-3xl font-bold text-slate-900 mt-2">8</h3>
           </div>
        </div>

        {/* Leads Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="font-bold text-slate-800">Oxirgi Arizalar (Leads)</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ism</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Telefon</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kurs</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sana</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {MOCK_LEADS.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8 bg-brand-100 rounded-full flex items-center justify-center text-brand-600">
                          <User size={16} />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{lead.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-500">
                        <Phone size={14} className="mr-2" />
                        {lead.phone}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {lead.course}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {lead.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                       {lead.status === 'new' && (
                         <span className="flex items-center text-xs font-medium text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full w-fit">
                           <Clock size={12} className="mr-1"/> Yangi
                         </span>
                       )}
                       {lead.status === 'contacted' && (
                         <span className="flex items-center text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full w-fit">
                           Aloqaga chiqildi
                         </span>
                       )}
                       {lead.status === 'enrolled' && (
                         <span className="flex items-center text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full w-fit">
                           <CheckCircle size={12} className="mr-1"/> O'qimoqda
                         </span>
                       )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;