
import React, { useState } from 'react';
import { AppStatus, VideoData } from './types';
import { extractVideoId, fetchTranscript } from './services/youtubeService';
import { generateSummary } from './services/geminiService';
import SummaryCard from './components/SummaryCard';
import ChatInterface from './components/ChatInterface';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [wordCount, setWordCount] = useState(250);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [videoData, setVideoData] = useState<VideoData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const lengthOptions = [
    { label: 'Short', value: 100 },
    { label: 'Medium', value: 250 },
    { label: 'Long', value: 500 },
  ];

  const handleGenerate = async () => {
    if (!url.trim()) return;
    
    const videoId = extractVideoId(url);
    if (!videoId) {
      setError("Please enter a valid YouTube URL.");
      return;
    }

    setError(null);
    setStatus(AppStatus.FETCHING_TRANSCRIPT);

    try {
      const transcript = await fetchTranscript(videoId);
      
      setStatus(AppStatus.SUMMARIZING);
      const summary = await generateSummary(transcript, wordCount);
      
      setVideoData({
        url,
        id: videoId,
        transcript,
        summary
      });
      setStatus(AppStatus.READY);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please try again.");
      setStatus(AppStatus.IDLE);
    }
  };

  const reset = () => {
    setUrl('');
    setVideoData(null);
    setStatus(AppStatus.IDLE);
    setError(null);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <i className="fas fa-video text-white text-sm"></i>
            </div>
            <span className="font-bold text-xl text-gray-900 tracking-tight">Summarizer AI</span>
          </div>
          <button 
            onClick={reset}
            className="text-gray-500 hover:text-indigo-600 transition-colors text-sm font-medium flex items-center gap-2"
          >
            <i className="fas fa-rotate-left"></i>
            Reset
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-12">
        {/* Intro Section */}
        <section className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Summarize <span className="text-indigo-600">Smartly</span>.
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Paste a YouTube URL, set your desired length, and get a crisp summary + a dedicated AI chatbot to answer your questions.
          </p>
        </section>

        {/* Configuration Card */}
        <section className="bg-white rounded-3xl shadow-xl shadow-indigo-100/40 p-6 md:p-8 border border-gray-100 space-y-8">
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-gray-700">YouTube Video URL</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <i className="fab fa-youtube text-red-500 text-lg"></i>
              </div>
              <input 
                type="text" 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className={`block w-full pl-11 pr-4 py-4 rounded-2xl border ${error ? 'border-red-300 ring-red-50' : 'border-gray-200'} focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all outline-none bg-gray-50/50`}
              />
            </div>
            {error && <p className="text-red-500 text-xs font-medium pl-1">{error}</p>}
          </div>

          <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <label className="text-sm font-semibold text-gray-700">Summary Length</label>
              
              <div className="flex flex-wrap items-center gap-2">
                {lengthOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setWordCount(option.value)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      wordCount === option.value
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
                
                <div className="flex items-center gap-2 ml-auto">
                  <input 
                    type="number"
                    value={wordCount}
                    onChange={(e) => setWordCount(Math.min(2000, Math.max(10, Number(e.target.value))))}
                    className="w-20 px-3 py-2 text-sm border border-gray-200 rounded-xl text-center font-medium bg-white text-gray-900 outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <span className="text-gray-400 text-xs uppercase font-bold tracking-wider">Words</span>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={status !== AppStatus.IDLE && status !== AppStatus.READY}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-indigo-200 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {status === AppStatus.IDLE || status === AppStatus.READY ? (
              <>
                <i className="fas fa-wand-magic-sparkles"></i>
                Generate Summary & Chatbot
              </>
            ) : (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Processing...
              </>
            )}
          </button>
        </section>

        {/* Results Section */}
        {status === AppStatus.FETCHING_TRANSCRIPT && (
          <LoadingSpinner message="Extracting transcript from video..." />
        )}

        {status === AppStatus.SUMMARIZING && (
          <LoadingSpinner message="AI is reading the transcript & crafting your summary..." />
        )}

        {status === AppStatus.READY && videoData && videoData.summary && (
          <div className="space-y-12 animate-in fade-in duration-1000">
            <SummaryCard summary={videoData.summary} />
            
            <div className="flex items-center gap-4 py-4">
              <div className="h-[1px] flex-1 bg-gray-200"></div>
              <span className="text-gray-400 text-sm font-medium uppercase tracking-widest">Q&A Session</span>
              <div className="h-[1px] flex-1 bg-gray-200"></div>
            </div>

            <ChatInterface transcript={videoData.transcript} />
          </div>
        )}
      </main>

      <footer className="mt-20 border-t border-gray-100 py-10 text-center">
        <p className="text-gray-400 text-sm">
          Built with <i className="fas fa-heart text-red-400 mx-1"></i> and Gemini AI
        </p>
      </footer>
    </div>
  );
};

export default App;
