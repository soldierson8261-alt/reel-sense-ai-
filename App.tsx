import React, { useState } from 'react';
import Header from './components/Header';
import InputSection from './components/InputSection';
import ResultsView from './components/ResultsView';
import { analyzeReel } from './services/geminiService';
import { AnalysisResult } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (url: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeReel(url);
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError("Failed to analyze reel. Please check the URL and try again. Sometimes the AI is busy, give it another shot!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-brand-pink selection:text-white">
      {/* Background Gradient Orbs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-pink/10 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-accent/10 rounded-full blur-[120px] animate-pulse-slow"></div>
      </div>

      <div className="container mx-auto px-4">
        <Header />
        
        <div className="flex flex-col items-center">
          <InputSection onAnalyze={handleAnalyze} isLoading={isLoading} />
          
          {error && (
            <div className="w-full max-w-2xl bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-8 flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
              <p className="text-red-200 text-sm">{error}</p>
            </div>
          )}

          {!result && !isLoading && !error && (
             <div className="text-center mt-12 opacity-50">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                 <div className="p-6 border border-slate-800 rounded-xl bg-slate-900/30">
                   <div className="text-4xl mb-4">🎣</div>
                   <h3 className="font-bold mb-2">Hook Analysis</h3>
                   <p className="text-sm">Optimize your first 3 seconds to stop the scroll.</p>
                 </div>
                 <div className="p-6 border border-slate-800 rounded-xl bg-slate-900/30">
                   <div className="text-4xl mb-4">🧠</div>
                   <h3 className="font-bold mb-2">Psychology</h3>
                   <p className="text-sm">Understand why your audience engages (or doesn't).</p>
                 </div>
                 <div className="p-6 border border-slate-800 rounded-xl bg-slate-900/30">
                   <div className="text-4xl mb-4">📈</div>
                   <h3 className="font-bold mb-2">Viral Growth</h3>
                   <p className="text-sm">Get actionable tips to Hack the Instagram Algorithm.</p>
                 </div>
               </div>
             </div>
          )}
        </div>

        {result && <ResultsView result={result} />}
      </div>
      
      <footer className="w-full py-8 text-center text-gray-600 text-sm mt-12 border-t border-slate-900">
        <p>© {new Date().getFullYear()} ReelSense AI. Built for Creators.</p>
      </footer>
    </div>
  );
};

export default App;
