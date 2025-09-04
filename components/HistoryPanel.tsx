
import React from 'react';
import type { HistoryItem } from '../types';
import { TrashIcon } from './icons';

interface HistoryPanelProps {
  history: HistoryItem[];
  onClear: () => void;
  onSelect: (item: HistoryItem) => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onClear, onSelect }) => {
  return (
    <div className="flex flex-col h-full bg-base-200 dark:bg-dark-base-200 border-l border-base-300 dark:border-dark-base-300">
      <header className="flex items-center justify-between p-4 border-b border-base-300 dark:border-dark-base-300">
        <h2 className="text-lg font-bold">History</h2>
        <button 
          onClick={onClear} 
          className="p-2 text-accent hover:text-error rounded-full transition-colors"
          aria-label="Clear History"
          disabled={history.length === 0}
        >
          <TrashIcon />
        </button>
      </header>
      <div className="flex-grow overflow-y-auto p-2">
        {history.length === 0 ? (
          <p className="text-center text-accent mt-8">No history yet.</p>
        ) : (
          <ul className="space-y-2">
            {history.map((item) => (
              <li
                key={item.id}
                onClick={() => onSelect(item)}
                className="cursor-pointer p-3 bg-base-100 dark:bg-dark-base-100 rounded-lg hover:bg-base-300 dark:hover:bg-dark-base-300 transition-colors"
              >
                <p className="text-xs text-accent truncate">{item.expression}</p>
                <p className="text-xl font-semibold truncate">{item.result}</p>
                <span className="text-xs px-2 py-1 bg-secondary text-secondary-content rounded-full">{item.mode}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
