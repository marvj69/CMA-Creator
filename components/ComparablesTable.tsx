import React from 'react';
import { Comparable } from '../types';

interface Props {
  comps: Comparable[];
}

const ComparablesTable: React.FC<Props> = ({ comps }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50/50">
            <th className="py-5 px-8 font-semibold text-slate-400 text-[11px] uppercase tracking-wider">Property Details</th>
            <th className="py-5 px-6 font-semibold text-slate-400 text-[11px] uppercase tracking-wider text-right">Sold Price</th>
            <th className="py-5 px-6 font-semibold text-slate-400 text-[11px] uppercase tracking-wider">Features</th>
            <th className="py-5 px-6 font-semibold text-slate-400 text-[11px] uppercase tracking-wider">Status</th>
            <th className="py-5 px-6 font-semibold text-slate-400 text-[11px] uppercase tracking-wider">Proximity</th>
            <th className="py-5 px-6 font-semibold text-slate-400 text-[11px] uppercase tracking-wider text-center">Relevance</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {comps.map((comp, idx) => (
            <tr key={idx} className="hover:bg-blue-50/30 transition-colors group">
              <td className="py-5 px-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-gray-200 overflow-hidden flex-shrink-0 shadow-inner">
                    <img 
                      src={`https://picsum.photos/seed/${idx + 155}/200/200`} 
                      alt="Property" 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <span className="font-semibold text-slate-700 text-sm group-hover:text-blue-700 transition-colors font-serif">{comp.address}</span>
                </div>
              </td>
              <td className="py-5 px-6 text-right font-bold text-slate-800 font-serif text-lg">
                ${comp.price.toLocaleString()}
              </td>
              <td className="py-5 px-6">
                <div className="flex items-center gap-3 text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                        <span className="font-bold text-slate-700">{comp.beds}</span> bd
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="font-bold text-slate-700">{comp.baths}</span> ba
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="font-bold text-slate-700">{comp.sqft.toLocaleString()}</span> sqft
                    </div>
                </div>
              </td>
              <td className="py-5 px-6">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide border
                  ${comp.soldDate.toLowerCase().includes('active') 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                    : 'bg-gray-100 text-slate-500 border-gray-200'}`}>
                   {comp.soldDate}
                </span>
              </td>
              <td className="py-5 px-6 text-sm text-slate-500 font-medium">
                {comp.distance}
              </td>
              <td className="py-5 px-6">
                 <div className="flex flex-col items-center gap-1.5">
                    <span className={`text-xs font-bold ${comp.similarityScore > 85 ? 'text-emerald-600' : 'text-slate-500'}`}>
                        {comp.similarityScore}%
                    </span>
                   <div className="w-16 h-1 bg-gray-100 rounded-full overflow-hidden">
                     <div 
                        className={`h-full rounded-full transition-all duration-1000 ease-out ${comp.similarityScore > 85 ? 'bg-emerald-500' : comp.similarityScore > 70 ? 'bg-blue-500' : 'bg-slate-300'}`} 
                        style={{ width: `${comp.similarityScore}%` }}
                      ></div>
                   </div>
                 </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ComparablesTable;