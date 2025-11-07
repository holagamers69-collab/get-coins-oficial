
import React, { useState, useRef } from 'react';
import { analyzeVideoWithGemini } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';

const VideoAnalyzer: React.FC = () => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [prompt, setPrompt] = useState<string>('Summarize the key moments in this video and suggest 5 engaging hashtags.');
  const [analysisResult, setAnalysisResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) { // 50MB limit
        setError('File is too large. Please select a video under 50MB.');
        setVideoFile(null);
        return;
      }
      setError('');
      setVideoFile(file);
    }
  };

  const handleAnalyzeClick = async () => {
    if (!videoFile || !prompt.trim()) {
      setError('Please select a video file and enter a prompt.');
      return;
    }
    setIsLoading(true);
    setError('');
    setAnalysisResult('');
    try {
      const result = await analyzeVideoWithGemini(videoFile, prompt);
      setAnalysisResult(result);
    } catch (err) {
      setError('An unexpected error occurred during analysis.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Analizador de Video con IA</h2>
        <p className="text-gray-600 mt-2">Obtén información clave de tus videos para mejorar tu contenido.</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="font-semibold text-gray-700 block mb-2">1. Sube tu video</label>
          <div 
            onClick={triggerFileSelect}
            className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors"
          >
            <input
              type="file"
              ref={fileInputRef}
              accept="video/*"
              onChange={handleFileChange}
              className="hidden"
            />
            {videoFile ? (
              <p className="text-green-600 font-medium">
                Video seleccionado: {videoFile.name} ({(videoFile.size / 1024 / 1024).toFixed(2)} MB)
              </p>
            ) : (
              <p className="text-gray-500">Haz clic aquí para seleccionar un video (máx 50MB)</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="prompt" className="font-semibold text-gray-700 block mb-2">2. Indica qué analizar</label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Ej: Describe las emociones en este video..."
          />
        </div>
        
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <button
          onClick={handleAnalyzeClick}
          disabled={isLoading || !videoFile}
          className="w-full flex items-center justify-center gap-2 bg-primary text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-primary-hover disabled:bg-gray-400 transition-all"
        >
          <SparklesIcon className="w-5 h-5" />
          {isLoading ? 'Analizando...' : 'Analizar Video'}
        </button>

        {isLoading && (
            <div className="text-center py-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <p className="mt-2 text-gray-600">El análisis puede tardar unos momentos...</p>
            </div>
        )}

        {analysisResult && (
          <div>
            <h3 className="text-xl font-bold mb-3">Resultados del Análisis:</h3>
            <div className="bg-gray-50 p-4 border border-gray-200 rounded-lg">
              <p className="text-gray-700 whitespace-pre-wrap">{analysisResult}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoAnalyzer;
