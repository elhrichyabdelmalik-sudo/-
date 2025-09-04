
import React from 'react';
import { CalculatorMode } from '../types';
import type { useCalculator } from '../hooks/useCalculator';

type DisplayProps = {
  state: ReturnType<typeof useCalculator>['state'];
};

export const Display: React.FC<DisplayProps> = ({ state }) => {
    const { displayValue, result, error, currentMode, statsResult, isLoading } = state;

    const renderDisplayContent = () => {
        if (currentMode === CalculatorMode.Statistics && statsResult) {
            return (
                <div className="text-sm text-left overflow-y-auto p-2">
                    <pre><code>{JSON.stringify(statsResult, null, 2)}</code></pre>
                </div>
            );
        }

        return (
            <>
                <div className="text-2xl text-accent dark:text-gray-400 break-all h-10">{displayValue}</div>
                <div className={`text-5xl font-bold truncate ${error ? 'text-error' : ''}`}>
                    {isLoading ? <span className="animate-pulse">...</span> : result || '0'}
                </div>
            </>
        );
    }

    return (
        <div className="bg-base-200 dark:bg-dark-base-300 p-4 text-right rounded-t-lg flex flex-col justify-end h-48">
           {renderDisplayContent()}
        </div>
    );
};
