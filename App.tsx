import React, { useState } from 'react';
import PropertyForm from './components/PropertyForm';
import ReportView from './components/ReportView';
import { PropertyInput, CMAData, AppStatus } from './types';
import { generateCMAReport } from './services/geminiService';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [reportData, setReportData] = useState<CMAData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerateReport = async (data: PropertyInput) => {
    setStatus(AppStatus.LOADING);
    setErrorMsg(null);
    try {
      const result = await generateCMAReport(data);
      setReportData(result);
      setStatus(AppStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      if (err.message && err.message.includes("401")) {
         setErrorMsg("Authentication Failed. Please verify your API Key configuration.");
      } else {
         setErrorMsg("Failed to generate report. Please verify the address and try again.");
      }
      setStatus(AppStatus.ERROR);
    }
  };

  const handleReset = () => {
    setStatus(AppStatus.IDLE);
    setReportData(null);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-slate-800">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-3 cursor-pointer" onClick={handleReset}>
              <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl shadow-lg shadow-slate-900/20">
                E
              </div>
              <span className="font-serif font-bold text-xl text-slate-900 tracking-tight">EstateMind</span>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">AI Market Analysis</span>
              <div className="h-4 w-px bg-gray-300"></div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Beta v1.0</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          
          {status === AppStatus.IDLE && (
            <div className="flex flex-col items-center animate-slide-up max-w-4xl mx-auto">
              <div className="text-center mb-12 space-y-4">
                <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-widest mb-2">
                  Next Gen Valuation
                </span>
                <h1 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 tracking-tight leading-tight">
                  Real Estate Intelligence,<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Simplified.</span>
                </h1>
                <p className="text-lg text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                  Enter a property address below to instantly generate a comprehensive Comparative Market Analysis (CMA) using advanced AI models.
                </p>
              </div>
              <PropertyForm onSubmit={handleGenerateReport} isLoading={false} />
            </div>
          )}

          {status === AppStatus.LOADING && (
             <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
               <div className="relative mb-8">
                 <div className="absolute inset-0 bg-blue-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
                 <div className="relative w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-gray-100">
                    <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                 </div>
               </div>
               <h2 className="text-2xl font-serif font-bold text-slate-900 mb-2">Analyzing Market Data</h2>
               <div className="flex flex-col items-center space-y-1">
                 <p className="text-slate-500 text-sm">Identifying comparable properties...</p>
                 <p className="text-slate-400 text-xs">Running valuation algorithms...</p>
               </div>
             </div>
          )}

          {status === AppStatus.ERROR && (
            <div className="flex flex-col items-center justify-center min-h-[50vh] animate-fade-in">
               <div className="bg-red-50 p-6 rounded-full mb-6 shadow-sm border border-red-100">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-red-500">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                </svg>
               </div>
               <h2 className="text-2xl font-serif font-bold text-slate-900 mb-2">Analysis Failed</h2>
               <p className="text-slate-500 mb-8 max-w-md text-center leading-relaxed">{errorMsg}</p>
               <button 
                  onClick={handleReset}
                  className="px-8 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 font-medium"
               >
                 Try Again
               </button>
            </div>
          )}

          {status === AppStatus.SUCCESS && reportData && (
            <ReportView data={reportData} onReset={handleReset} />
          )}

        </div>
      </main>

       {/* Footer */}
       <footer className="border-t border-gray-200 py-10 mt-auto bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
             <div className="w-6 h-6 bg-slate-200 rounded flex items-center justify-center text-slate-500 font-serif font-bold text-xs">E</div>
             <span className="text-slate-400 font-serif text-sm">EstateMind AI</span>
          </div>
          <p className="text-slate-400 text-sm font-light">
            Powered by OpenRouter & Gemini Flash. © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;