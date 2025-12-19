import React, { useState } from 'react';
import { Link, Sparkles, Loader2 } from 'lucide-react';

interface InputSectionProps {
  onAnalyze: (url: string) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onAnalyze, isLoading }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-12 px-4">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-pink to-brand-accent rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-500"></div>
        <div className="relative flex flex-col sm:flex-row bg-brand-card rounded-xl p-2 border border-slate-700/50 shadow-2xl">
          <div className="flex-1 flex items-center px-4 py-3 sm:py-0">
            <Link className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0" />
            <input
              type="url"
              placeholder="Paste Instagram Reel Link..."
              className="w-full bg-transparent text-white placeholder-gray-500 outline-none border-none text-base"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !url.trim()}
            className={`
              flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300
              ${isLoading 
                ? 'bg-slate-700 cursor-not-allowed' 
                : 'bg-gradient-to-r from-brand-pink to-brand-accent hover:shadow-lg hover:shadow-brand-accent/30 hover:scale-[1.02] active:scale-[0.98]'}
            `}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                Analyze Reel 
                <Sparkles className="w-5 h-5 ml-2" />
              </>
            )}
          </button>
        </div>
      </form>
      <p className="text-center text-xs text-gray-500 mt-4">
        Paste a generic link to test if you don't have one handy. AI simulates analysis based on URL patterns.
      </p>
    </div>
  );
};

export default InputSection;
