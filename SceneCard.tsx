
import React from 'react';

interface SceneCardProps {
  sceneNumber: number;
  imageSrc?: string;
  description: string;
  transcriptSnippet: string;
}

export const SceneCard: React.FC<SceneCardProps> = ({
  sceneNumber,
  imageSrc,
  description,
  transcriptSnippet,
}) => {
  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden shadow-md border border-slate-700 flex flex-col md:flex-row">
      <div className="md:w-1/2 lg:w-5/12 xl:w-4/12 flex-shrink-0">
        {imageSrc ? (
          <img
            src={`data:image/png;base64,${imageSrc}`}
            alt={description}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-slate-700 flex items-center justify-center animate-pulse min-h-[200px]">
            <svg className="w-10 h-10 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col justify-center">
        <h3 className="text-sm font-semibold text-cyan-400 mb-2">
          SCENE {sceneNumber}
        </h3>
        <p className="text-lg font-medium text-gray-100 mb-4">{description}</p>
        <blockquote className="border-l-4 border-slate-600 pl-4">
          <p className="text-gray-400 italic">"{transcriptSnippet}"</p>
        </blockquote>
      </div>
    </div>
  );
};
