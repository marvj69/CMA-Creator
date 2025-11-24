import React from 'react';
import { CMAData } from '../types';
import MarketChart from './MarketChart';
import ComparablesTable from './ComparablesTable';

interface Props {
  data: CMAData;
  onReset: () => void;
}

const ReportView: React.FC<Props> = ({ data, onReset }) => {
  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  const avgPrice = (data.estimatedValueLow + data.estimatedValueHigh) / 2;

  // Simple markdown renderer for the report content
  const renderMarkdown = (text: string) => {
    if (!text) return null;
    
    // Split by lines to handle some basic formatting
    return text.split('\n').map((line, index) => {
      // Headers
      if (line.startsWith('## ')) {
        return <h2 key={index} className="text-2xl font-serif font-bold text-slate-900 mt-8 mb-4 border-b border-gray-100 pb-2">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-xl font-serif font-bold text-slate-800 mt-6 mb-3">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('#### ')) {
        return <h4 key={index} className="text-lg font-bold text-slate-800 mt-4 mb-2">{line.replace('#### ', '')}</h4>;
      }
      
      // Bullet points
      if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
        return (
          <div key={index} className="flex gap-2 mb-2 ml-4">
            <span className="text-blue-500 mt-1.5">•</span>
            <p className="text-slate-700 leading-relaxed">{line.replace(/^[\*\-]\s/, '')}</p>
          </div>
        );
      }
      
      // Numbered lists
      if (/^\d+\./.test(line.trim())) {
         return (
            <div key={index} className="flex gap-2 mb-2 ml-4">
              <span className="text-slate-900 font-bold text-sm mt-1">{line.split('.')[0]}.</span>
              <p className="text-slate-700 leading-relaxed">{line.replace(/^\d+\.\s/, '')}</p>
            </div>
         );
      }

      // Empty lines
      if (line.trim() === '') {
        return <div key={index} className="h-2"></div>;
      }

      // Standard paragraphs
      return <p key={index} className="text-slate-600 leading-relaxed mb-2">{line}</p>;
    });
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <button 
          onClick={onReset}
          className="group flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-medium text-sm"
        >
          <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center group-hover:border-gray-300 transition-colors shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </div>
          <span className="font-serif">Back to Search</span>
        </button>
        <div className="flex gap-3">
             <button 
                onClick={() => window.print()}
                className="flex items-center gap-2 bg-slate-900 text-white hover:bg-slate-800 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-slate-900/10 transition-all transform hover:-translate-y-0.5"
             >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
                </svg>
                Print Report
            </button>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Subject Property Card */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-8 border border-gray-200 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <svg className="w-64 h-64" viewBox="0 0 24 24" fill="currentColor"><path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            </div>
            
            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider">
                        Subject Property
                    </span>
                    <span className="text-slate-500 font-medium text-sm">{data.subjectProperty.propertyType}</span>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{data.subjectProperty.address}</h1>
                
                <div className="flex flex-wrap gap-8 text-slate-700">
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Bedrooms</p>
                        <p className="text-2xl font-semibold font-serif">{data.subjectProperty.beds}</p>
                    </div>
                    <div className="w-px h-10 bg-gray-100"></div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Bathrooms</p>
                        <p className="text-2xl font-semibold font-serif">{data.subjectProperty.baths}</p>
                    </div>
                    <div className="w-px h-10 bg-gray-100"></div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Square Ft</p>
                        <p className="text-2xl font-semibold font-serif">{data.subjectProperty.sqft.toLocaleString()}</p>
                    </div>
                    <div className="w-px h-10 bg-gray-100"></div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Est. Price/SqFt</p>
                        <p className="text-2xl font-semibold font-serif text-blue-600">${data.pricePerSqFt}</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Valuation Card */}
        <div className="lg:col-span-4 bg-slate-900 text-white rounded-2xl p-8 shadow-xl shadow-slate-900/20 flex flex-col justify-between relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent"></div>
             <div className="relative z-10">
                 <p className="text-slate-300 text-xs font-bold uppercase tracking-widest mb-4">AI Market Valuation</p>
                 <div className="text-4xl lg:text-5xl font-serif font-bold tracking-tight mb-2">
                     {formatCurrency(avgPrice)}
                 </div>
                 <div className="flex items-center gap-2 text-sm text-slate-300 mb-8">
                     <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                     High Confidence
                 </div>
                 
                 <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/10">
                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-300">Conservative</span>
                        <span className="text-slate-300">Aggressive</span>
                    </div>
                    <div className="flex justify-between font-mono font-medium">
                        <span>{formatCurrency(data.estimatedValueLow)}</span>
                        <span>{formatCurrency(data.estimatedValueHigh)}</span>
                    </div>
                    {/* Range Bar */}
                    <div className="w-full h-1.5 bg-slate-700 rounded-full mt-3 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-emerald-400 to-blue-500 w-3/4 mx-auto rounded-full opacity-80"></div>
                    </div>
                 </div>
             </div>
        </div>

        {/* Market Trends */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
             <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-serif font-bold text-slate-900">Price History & Trends</h3>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-900"></span>
                    <span className="text-xs text-slate-500 font-medium">Market Average</span>
                </div>
             </div>
             <MarketChart data={data.marketTrends} />
        </div>

        {/* Key Insights */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-8 border border-gray-200 shadow-sm flex flex-col">
            <h3 className="text-lg font-serif font-bold text-slate-900 mb-4">Analyst Summary</h3>
            <div className="flex-grow">
                 <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {data.marketSummary}
                 </p>
                 
                 <div className="space-y-4">
                    <div className="flex items-start gap-3">
                        <div className="mt-1 min-w-[20px] h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                             <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                        </div>
                        <div>
                             <p className="text-xs font-bold text-slate-900 uppercase">Neighborhood</p>
                             <p className="text-xs text-slate-500">{data.neighborhoodVibe}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="mt-1 min-w-[20px] h-5 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                             <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" /></svg>
                        </div>
                         <div>
                             <p className="text-xs font-bold text-slate-900 uppercase">Inventory</p>
                             <p className="text-xs text-slate-500">Current inventory levels are {data.marketTrends[data.marketTrends.length-1]?.inventoryLevel?.toLowerCase() || 'stable'}.</p>
                        </div>
                    </div>
                 </div>
            </div>
        </div>
      </div>

      {/* Comparables Section */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-100">
             <h3 className="text-xl font-serif font-bold text-slate-900">Comparable Properties</h3>
             <p className="text-slate-500 text-sm mt-1">Properties matched based on location, size, and features.</p>
        </div>
        <ComparablesTable comps={data.comparables} />
      </div>

      {/* Full Detailed Report - New Section */}
      {data.fullReportMarkdown && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mt-8">
           <div className="p-8 md:p-12 bg-slate-50 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900">Detailed Analyst Report</h3>
                <p className="text-slate-500 mt-2">Comprehensive market analysis generated by EstateMind AI.</p>
              </div>
              <div className="hidden md:block opacity-50">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-12 h-12 text-slate-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
              </div>
           </div>
           <div className="p-8 md:p-16 max-w-4xl mx-auto">
              <div className="prose prose-slate max-w-none prose-headings:font-serif prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-8 prose-p:text-slate-600">
                {renderMarkdown(data.fullReportMarkdown)}
              </div>
              
              <div className="mt-16 pt-8 border-t border-gray-100 text-center">
                  <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">End of Report</p>
                  <p className="text-xs text-slate-400 mt-2">Generated {new Date().toLocaleDateString()}</p>
              </div>
           </div>
        </div>
      )}

    </div>
  );
};

export default ReportView;