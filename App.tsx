
import React, { useState, useEffect } from 'react';
import { Calculator } from './components/Calculator';
import { useCalculator } from './hooks/useCalculator';
import { HistoryPanel } from './components/HistoryPanel';
import { SettingsPanel } from './components/SettingsPanel';
import { HistoryIcon, SettingsIcon, CloseIcon } from './components/icons';
import type { Settings } from './types';

const App: React.FC = () => {
  const calculator = useCalculator();
  const [isHistoryVisible, setIsHistoryVisible] = useState(false);
  const [isSettingsVisible, setIsSettingsVisible] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (calculator.state.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [calculator.state.settings.theme]);

  const handleSettingsChange = (newSettings: Settings) => {
    calculator.updateSettings(newSettings);
  };

  const currentPanel = isHistoryVisible ? 'history' : isSettingsVisible ? 'settings' : 'calculator';

  return (
    <div className="flex flex-col h-screen bg-base-100 dark:bg-dark-base-100 text-base-content dark:text-dark-base-content transition-colors duration-300">
      <header className="flex items-center justify-between p-4 bg-base-200 dark:bg-dark-base-200 border-b border-base-300 dark:border-dark-base-300 shadow-md">
        <h1 className="text-xl font-bold">Gemini Pro Calculator</h1>
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => { setIsHistoryVisible(!isHistoryVisible); setIsSettingsVisible(false); }}
            className="p-2 rounded-full hover:bg-base-300 dark:hover:bg-dark-base-300 transition-colors"
            aria-label="Toggle History"
          >
            {isHistoryVisible ? <CloseIcon /> : <HistoryIcon />}
          </button>
          <button 
            onClick={() => { setIsSettingsVisible(!isSettingsVisible); setIsHistoryVisible(false); }}
            className="p-2 rounded-full hover:bg-base-300 dark:hover:bg-dark-base-300 transition-colors"
            aria-label="Toggle Settings"
          >
            {isSettingsVisible ? <CloseIcon /> : <SettingsIcon />}
          </button>
        </div>
      </header>

      <main className="flex-grow flex overflow-hidden">
        <div className={`w-full transition-transform duration-300 ease-in-out flex ${currentPanel !== 'calculator' ? ' -translate-x-full' : ''}`}>
          <Calculator calculator={calculator} />
        </div>
        <div className={`absolute top-0 right-0 h-full w-full md:w-96 bg-base-100 dark:bg-dark-base-100 transition-transform duration-300 ease-in-out transform ${currentPanel === 'history' ? 'translate-x-0' : 'translate-x-full'}`}>
          <HistoryPanel 
            history={calculator.state.history}
            onClear={calculator.clearHistory}
            onSelect={(item) => {
              calculator.recallHistory(item);
              setIsHistoryVisible(false);
            }}
          />
        </div>
         <div className={`absolute top-0 right-0 h-full w-full md:w-96 bg-base-100 dark:bg-dark-base-100 transition-transform duration-300 ease-in-out transform ${currentPanel === 'settings' ? 'translate-x-0' : 'translate-x-full'}`}>
          <SettingsPanel 
            settings={calculator.state.settings}
            onSettingsChange={handleSettingsChange}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
