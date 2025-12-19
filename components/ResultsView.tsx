import React from 'react';
import { AnalysisResult } from '../types';
import { 
  Trophy, 
  Target, 
  CheckCircle2, 
  XCircle, 
  BrainCircuit, 
  TrendingUp, 
  Lightbulb, 
  MessageSquare, 
  Zap,
  Share2
} from 'lucide-react';

interface ResultsViewProps {
  result: AnalysisResult;
}

const Card: React.FC<{ children: React.ReactNode; className?: string; title?: React.ReactNode; icon?: React.ReactNode }> = ({ children, className = '', title, icon }) => (
  <div className={`bg-brand-card rounded-2xl border border-slate-800 p-6 shadow-xl ${className}`}>
    {(title || icon) && (
      <div className="flex items-center space-x-3 mb-4 pb-4 border-b border-slate-800/50">
        {icon && <div className="text-brand-accent">{icon}</div>}
        {title && <h3 className="text-lg font-bold text-slate-100">{title}</h3>}
      </div>
    )}
    {children}
  </div>
);

const ScoreRing: React.FC<{ score: number }> = ({ score }) => {
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (score / 10) * circumference;
  
  let colorClass = "text-red-500";
  if (score >= 8) colorClass = "text-green-500";
  else if (score >= 5) colorClass = "text-yellow-500";

  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="64"
          cy="64"
          r="40"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          className="text-slate-800"
        />
        <circle
          cx="64"
          cy="64"
          r="40"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className={`${colorClass} transition-all duration-1000 ease-out`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold">{score}</span>
        <span className="text-xs text-gray-500 uppercase">Score</span>
      </div>
    </div>
  );
};

const ResultsView: React.FC<ResultsViewProps> = ({ result }) => {
  return (
    <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 animate-fade-in-up pb-20">
      
      {/* 1. Overview & Score - Top Section */}
      <div className="col-span-1 md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-1 md:col-span-1 flex flex-col items-center justify-center bg-gradient-to-b from-brand-card to-slate-900">
          <ScoreRing score={result.reelScore} />
          <h2 className="mt-4 text-xl font-bold text-center">Reel Performance</h2>
          <p className="text-sm text-gray-400 mt-1">{result.finalVerdict.slice(0, 60)}...</p>
        </Card>

        <Card className="col-span-1 md:col-span-2" title="Reel Overview" icon={<Trophy className="w-5 h-5 text-yellow-400" />}>
          <p className="text-gray-300 leading-relaxed">{result.reelOverview}</p>
          <div className="mt-6 p-4 bg-slate-900/50 rounded-lg border border-slate-700/30">
             <div className="flex items-start space-x-3">
               <Target className="w-5 h-5 text-brand-pink mt-1 flex-shrink-0" />
               <div>
                 <h4 className="font-semibold text-brand-pink mb-1">Hook Analysis</h4>
                 <p className="text-sm text-gray-300 mb-2">{result.hookAnalysis.critique}</p>
                 <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${
                   result.hookAnalysis.strength === 'High' ? 'bg-green-500/20 text-green-400' :
                   result.hookAnalysis.strength === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                   'bg-red-500/20 text-red-400'
                 }`}>
                   Strength: {result.hookAnalysis.strength}
                 </span>
               </div>
             </div>
          </div>
        </Card>
      </div>

      {/* 2. Strengths & Weaknesses */}
      <div className="col-span-1 md:col-span-6">
        <Card title="What's Working" icon={<CheckCircle2 className="w-5 h-5 text-green-400" />}>
          <ul className="space-y-3">
            {result.contentStrengths.map((item, idx) => (
              <li key={idx} className="flex items-start text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      
      <div className="col-span-1 md:col-span-6">
        <Card title="Needs Improvement" icon={<XCircle className="w-5 h-5 text-red-400" />}>
          <ul className="space-y-3">
            {result.weakAreas.map((item, idx) => (
              <li key={idx} className="flex items-start text-gray-300">
                <XCircle className="w-4 h-4 text-red-500 mr-2 mt-1 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* 3. Psychology & Algorithm */}
      <div className="col-span-1 md:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Audience Psychology" icon={<BrainCircuit className="w-5 h-5 text-brand-accent" />}>
          <p className="text-gray-300 italic">"{result.audiencePsychology}"</p>
        </Card>
        <Card title="Algorithm Hacks" icon={<TrendingUp className="w-5 h-5 text-blue-400" />}>
          <p className="text-gray-300">{result.algorithmOptimization}</p>
        </Card>
      </div>

      {/* 4. 10 Power Tips - Full Width */}
      <div className="col-span-1 md:col-span-12">
        <Card title="10 Powerful Improvement Tips" icon={<Lightbulb className="w-5 h-5 text-yellow-300" />}>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {result.improvementTips.map((tip, idx) => (
               <div key={idx} className="flex items-start p-3 bg-slate-900/40 rounded-lg">
                 <span className="flex items-center justify-center w-6 h-6 rounded-full bg-brand-accent/20 text-brand-accent text-xs font-bold mr-3 flex-shrink-0">
                   {idx + 1}
                 </span>
                 <p className="text-sm text-gray-300">{tip}</p>
               </div>
             ))}
           </div>
        </Card>
      </div>

      {/* 5. Caption & Bonus - Split */}
      <div className="col-span-1 md:col-span-7">
        <Card title="Caption & CTA Strategy" icon={<MessageSquare className="w-5 h-5 text-pink-400" />}>
           <div className="mb-4">
             <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Recommended Formula</h4>
             <div className="p-3 bg-slate-950 rounded border border-slate-800 text-brand-pink font-mono text-sm">
               {result.captionSuggestions.formula}
             </div>
           </div>
           <div>
             <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">CTA Examples</h4>
             <ul className="space-y-2">
               {result.captionSuggestions.examples.map((ex, i) => (
                 <li key={i} className="flex items-center text-sm text-gray-300">
                   <div className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2"></div>
                   "{ex}"
                 </li>
               ))}
             </ul>
           </div>
        </Card>
      </div>

      <div className="col-span-1 md:col-span-5">
        <Card title="Bonus Creative Ideas" icon={<Zap className="w-5 h-5 text-yellow-400" />}>
          <ul className="space-y-4">
            {result.bonusCreativeIdeas.map((idea, idx) => (
              <li key={idx} className="flex items-start text-sm text-gray-300">
                <SparkleIcon className="w-4 h-4 text-yellow-400 mr-2 mt-0.5 flex-shrink-0" />
                {idea}
              </li>
            ))}
          </ul>
        </Card>
      </div>
      
      {/* 6. Final Verdict */}
      <div className="col-span-1 md:col-span-12">
        <div className="bg-gradient-to-r from-brand-card to-brand-dark border border-brand-accent/30 rounded-2xl p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-pink via-brand-accent to-brand-orange"></div>
          <h3 className="text-2xl font-bold text-white mb-4">Final Verdict</h3>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
            {result.finalVerdict}
          </p>
          <div className="mt-6 flex justify-center">
             <button className="flex items-center px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-full text-sm font-medium transition-colors text-gray-300">
                <Share2 className="w-4 h-4 mr-2" /> Share Analysis
             </button>
          </div>
        </div>
      </div>

    </div>
  );
};

const SparkleIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
  </svg>
);

export default ResultsView;
