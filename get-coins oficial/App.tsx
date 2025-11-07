import React, { useState } from 'react';
import Header from './components/Header';
import TopUpFlow from './components/TopUpFlow';
import VideoAnalyzer from './components/VideoAnalyzer';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.TOPUP);

  return (
    <div className="min-h-screen font-sans text-gray-800">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="p-4 sm:p-6 md:p-8">
        <div className="max-w-4xl mx-auto">
          {currentView === AppView.TOPUP && <TopUpFlow />}
          {currentView === AppView.ANALYZER && <VideoAnalyzer />}
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Get Coins. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;