
import React from 'react';
import { ClapperboardIcon } from './icons';

export const Welcome: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <ClapperboardIcon className="w-24 h-24 text-slate-600 mb-6" />
      <h2 className="text-2xl font-bold text-gray-200">
        Visualize Your Story
      </h2>
      <p className="mt-2 max-w-md text-gray-400">
        Paste a video transcript into the panel on the left and click "Create Storyboard" to see the magic happen. The AI will generate a scene-by-scene visual representation of your content.
      </p>
    </div>
  );
};
