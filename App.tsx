
import React, { useState, useCallback } from 'react';
import { InputPanel } from './components/InputPanel';
import { Storyboard } from './components/Storyboard';
import { Header } from './components/Header';
import { Loader } from './components/Loader';
import { Welcome } from './components/Welcome';
import { ErrorDisplay } from './components/ErrorDisplay';
import { extractScenesFromTranscript, generateImageForScene } from './services/geminiService';
import { Scene } from './types';

const App: React.FC = () => {
  const [transcript, setTranscript] = useState<string>('');
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [images, setImages] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerateStoryboard = useCallback(async () => {
    if (!transcript.trim()) {
      setError('Please enter a transcript to begin.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setScenes([]);
    setImages({});

    try {
      // Step 1: Extract Scenes
      setLoadingMessage('Analyzing transcript and extracting scenes...');
      const extractedScenes = await extractScenesFromTranscript(transcript);
      if (!extractedScenes || extractedScenes.length === 0) {
        throw new Error("Could not extract any scenes from the transcript. Please try a different one.");
      }
      setScenes(extractedScenes);

      // Step 2: Generate Images for each scene
      const imagePromises = extractedScenes.map(async (scene, index) => {
        setLoadingMessage(`Generating image ${index + 1} of ${extractedScenes.length}: "${scene.description}"`);
        const imageBase64 = await generateImageForScene(scene.description);
        return { id: scene.id, imageBase64 };
      });
      
      for (const promise of imagePromises) {
          const result = await promise;
          setImages(prev => ({...prev, [result.id]: result.imageBase64 }));
      }

    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate storyboard. ${errorMessage}`);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, [transcript]);

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 xl:col-span-3">
          <InputPanel
            transcript={transcript}
            setTranscript={setTranscript}
            onSubmit={handleGenerateStoryboard}
            isLoading={isLoading}
          />
        </div>
        <div className="lg:col-span-8 xl:col-span-9 bg-slate-800/50 rounded-lg shadow-lg border border-slate-700 min-h-[60vh] flex flex-col">
          {isLoading ? (
            <Loader message={loadingMessage} />
          ) : error ? (
            <ErrorDisplay message={error} />
          ) : scenes.length > 0 ? (
            <Storyboard scenes={scenes} images={images} />
          ) : (
            <Welcome />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
