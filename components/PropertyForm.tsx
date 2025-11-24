import React, { useState } from 'react';
import { PropertyInput } from '../types';

interface Props {
  onSubmit: (data: PropertyInput) => void;
  isLoading: boolean;
}

const PropertyForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<PropertyInput>({
    address: '',
    beds: 3,
    baths: 2,
    sqft: 2000,
    propertyType: 'Single Family',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'beds' || name === 'baths' || name === 'sqft' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200/50 overflow-hidden border border-gray-100">
        <div className="p-8 md:p-10">
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-100">
             <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
                </svg>
             </div>
             <div>
                <h2 className="text-xl font-serif font-bold text-slate-900">Property Details</h2>
                <p className="text-slate-400 text-sm">Tell us about the home you want to value</p>
             </div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-slate-700">Property Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  name="address"
                  required
                  placeholder="e.g. 123 Maple Avenue, Springfield, IL"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-200 text-slate-900 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none font-medium placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Beds</label>
                <input
                  type="number"
                  name="beds"
                  min="0"
                  value={formData.beds}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Baths</label>
                <input
                  type="number"
                  name="baths"
                  min="0"
                  step="0.5"
                  value={formData.baths}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
                />
              </div>
              <div className="col-span-2 space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Square Footage</label>
                <div className="relative">
                    <input
                      type="number"
                      name="sqft"
                      min="0"
                      value={formData.sqft}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all pr-12"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium pointer-events-none">sq ft</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700">Property Type</label>
                    <div className="relative">
                        <select
                            name="propertyType"
                            value={formData.propertyType}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all appearance-none"
                        >
                            <option value="Single Family">Single Family Home</option>
                            <option value="Condo">Condo / Apartment</option>
                            <option value="Townhouse">Townhouse</option>
                            <option value="Multi-Family">Multi-Family</option>
                        </select>
                         <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-slate-500">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                         </div>
                    </div>
                </div>
                <div className="space-y-2">
                     <label className="block text-sm font-semibold text-slate-700">Condition / Notes</label>
                     <input 
                         type="text"
                         name="notes"
                         value={formData.notes}
                         onChange={handleChange}
                         placeholder="e.g. Renovated 2023, Pool"
                         className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
                     />
                </div>
            </div>

            <div className="pt-4">
                <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-4 px-6 rounded-xl font-bold text-white text-lg shadow-xl shadow-blue-600/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]
                    ${isLoading 
                    ? 'bg-slate-300 cursor-not-allowed shadow-none' 
                    : 'bg-slate-900 hover:bg-slate-800'
                    }`}
                >
                {isLoading ? 'Processing...' : 'Generate Market Analysis'}
                </button>
            </div>
          </form>
        </div>
        <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-center gap-2 text-slate-400 text-xs font-medium">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clipRule="evenodd" />
            </svg>
            Secure Analysis Environment
        </div>
      </div>
    </div>
  );
};

export default PropertyForm;