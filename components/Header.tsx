import React from 'react';
import { Clapperboard } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-8 flex flex-col items-center justify-center space-y-2">
      <div className="flex items-center space-x-3">
        <div className="bg-gradient-to-tr from-brand-orange via-brand-pink to-brand-accent p-3 rounded-xl shadow-lg shadow-purple-500/20">
          <Clapperboard className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 tracking-tight">
          ReelSense AI
        </h1>
      </div>
      <p className="text-gray-400 font-medium tracking-wide text-sm sm:text-base">
        Analyze. Improve. <span className="text-brand-pink">Go Viral.</span>
      </p>
    </header>
  );
};

export default Header;
