import React from 'react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
  const navItemClasses = "px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200";
  const activeClasses = "bg-primary text-white";
  const inactiveClasses = "text-gray-600 hover:bg-gray-200";

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">Get Coins</h1>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button
              onClick={() => setCurrentView(AppView.TOPUP)}
              className={`${navItemClasses} ${currentView === AppView.TOPUP ? activeClasses : inactiveClasses}`}
            >
              Coin Top-up
            </button>
            <button
              onClick={() => setCurrentView(AppView.ANALYZER)}
              className={`${navItemClasses} ${currentView === AppView.ANALYZER ? activeClasses : inactiveClasses}`}
            >
              Creator Tools
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;