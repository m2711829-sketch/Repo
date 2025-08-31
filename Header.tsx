
import React from 'react';
import { ClapperboardIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/50 border-b border-slate-700 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
             <ClapperboardIcon className="h-8 w-8 text-cyan-400" />
            <h1 className="text-xl font-bold text-gray-100">
              YouTube Transcript Visualizer
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};
