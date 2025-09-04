
import React from 'react';
import type { Settings } from '../types';

interface SettingsPanelProps {
  settings: Settings;
  onSettingsChange: (newSettings: Settings) => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onSettingsChange }) => {
  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSettingsChange({ ...settings, theme: e.target.value as 'light' | 'dark' });
  };

  const handleDecimalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSettingsChange({ ...settings, decimalPlaces: parseInt(e.target.value, 10) });
  };

  return (
    <div className="flex flex-col h-full bg-base-200 dark:bg-dark-base-200 border-l border-base-300 dark:border-dark-base-300">
      <header className="p-4 border-b border-base-300 dark:border-dark-base-300">
        <h2 className="text-lg font-bold">Settings</h2>
      </header>
      <div className="flex-grow p-4 space-y-6">
        <div>
          <label htmlFor="theme-select" className="block text-sm font-medium mb-2">Theme</label>
          <select
            id="theme-select"
            value={settings.theme}
            onChange={handleThemeChange}
            className="w-full p-2 border rounded-md bg-base-100 dark:bg-dark-base-100 border-base-300 dark:border-dark-base-300 focus:ring-primary focus:border-primary"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
        <div>
          <label htmlFor="decimal-places" className="block text-sm font-medium mb-2">Decimal Places: {settings.decimalPlaces}</label>
          <input
            id="decimal-places"
            type="range"
            min="0"
            max="10"
            value={settings.decimalPlaces}
            onChange={handleDecimalChange}
            className="w-full h-2 bg-base-300 dark:bg-dark-base-300 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
