
import React from 'react';
import { Scene } from '../types';
import { SceneCard } from './SceneCard';

interface StoryboardProps {
  scenes: Scene[];
  images: Record<string, string>;
}

export const Storyboard: React.FC<StoryboardProps> = ({ scenes, images }) => {
  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
      <h2 className="text-2xl font-bold text-gray-100 mb-6">Your Visual Storyboard</h2>
      <div className="space-y-8">
        {scenes.map((scene, index) => (
          <SceneCard
            key={scene.id}
            sceneNumber={index + 1}
            imageSrc={images[scene.id]}
            description={scene.description}
            transcriptSnippet={scene.transcriptSnippet}
          />
        ))}
      </div>
    </div>
  );
};
