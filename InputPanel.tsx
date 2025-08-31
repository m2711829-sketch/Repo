
import React from 'react';
import { SparklesIcon } from './icons';

interface InputPanelProps {
  transcript: string;
  setTranscript: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const InputPanel: React.FC<InputPanelProps> = ({
  transcript,
  setTranscript,
  onSubmit,
  isLoading,
}) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700 h-full flex flex-col">
      <h2 className="text-lg font-semibold text-gray-100 mb-4">
        1. Paste Your Transcript
      </h2>
      <p className="text-sm text-gray-400 mb-4">
        Provide the full transcript of a YouTube video. The AI will analyze it to create a scene-by-scene storyboard.
      </p>
      <textarea
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
        placeholder="Paste your video transcript here..."
        className="w-full flex-grow p-3 bg-slate-900 border border-slate-600 rounded-md text-gray-300 placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-150 ease-in-out resize-none"
        rows={15}
        disabled={isLoading}
      />
      <div className="mt-6">
        <button
          onClick={onSubmit}
          disabled={isLoading || !transcript.trim()}
          className="w-full flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 transition-all duration-200"
        >
          <SparklesIcon className="w-5 h-5 mr-2" />
          {isLoading ? 'Generating...' : 'Create Storyboard'}
        </button>
      </div>
    </div>
  );
};
