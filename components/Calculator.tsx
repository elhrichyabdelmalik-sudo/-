
import React, { useEffect, useCallback } from 'react';
import { MODES, SCIENTIFIC_BUTTONS, UNITS } from '../constants';
import { CalculatorMode, UnitCategory } from '../types';
import type { useCalculator } from '../hooks/useCalculator';
import { Display } from './Display';
import { ArrowRightIcon, BrainCircuitIcon, LoaderIcon, RulerIcon, SigmaIcon } from './icons';

type CalculatorProps = {
  calculator: ReturnType<typeof useCalculator>;
};

const ModeButton: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex-1 flex flex-col items-center justify-center p-2 text-sm font-medium transition-colors duration-200 rounded-md ${
      isActive
        ? 'bg-primary text-primary-content'
        : 'bg-secondary hover:bg-secondary-focus text-secondary-content'
    }`}
  >
    {icon}
    <span className="mt-1">{label}</span>
  </button>
);

const ScientificPanel: React.FC<CalculatorProps> = ({ calculator }) => {
  const { handleButtonPress, calculateScientific } = calculator;

  const onButtonPress = (value: string) => {
    if(value === '=') {
        calculateScientific();
    } else {
        handleButtonPress(value);
    }
  };

  return (
    <div className="grid grid-cols-4 gap-2 p-4 flex-grow bg-base-200 dark:bg-dark-base-200 rounded-b-lg">
      {SCIENTIFIC_BUTTONS.flat().map((btn) => {
        const isEquals = btn === '=';
        const isDel = btn === 'Del';
        const isOperator = ['/', '*', '-', '+', '^'].includes(btn);
        
        return (
          <button
            key={btn}
            onClick={() => onButtonPress(btn)}
            className={`
              flex items-center justify-center h-16 rounded-lg text-2xl font-semibold transition-transform duration-100 active:scale-95
              ${isEquals ? 'col-span-2 bg-primary hover:bg-primary-focus text-primary-content' : ''}
              ${isDel ? 'col-span-2 bg-accent hover:bg-accent-focus text-accent-content' : ''}
              ${!isEquals && !isDel && isOperator ? 'bg-secondary hover:bg-secondary-focus text-secondary-content' : ''}
              ${!isEquals && !isDel && !isOperator ? 'bg-base-300 dark:bg-dark-base-300 hover:bg-base-200 dark:hover:bg-dark-base-200' : ''}
            `}
          >
            {btn === '√' ? '√x' : btn === '*' ? '×' : btn === '/' ? '÷' : btn}
          </button>
        );
      })}
    </div>
  );
};

const StatisticsPanel: React.FC<CalculatorProps> = ({ calculator }) => {
    const { state, setStatsInput, calculateStatistics } = calculator;
    
    return (
        <div className="p-4 flex flex-col gap-4 flex-grow">
            <label htmlFor="stats-input" className="text-sm font-medium">Enter numbers separated by commas:</label>
            <textarea 
                id="stats-input"
                value={state.statsInput}
                onChange={(e) => setStatsInput(e.target.value)}
                className="w-full p-2 border rounded-md bg-base-200 dark:bg-dark-base-200 border-base-300 dark:border-dark-base-300 focus:ring-primary focus:border-primary"
                rows={4}
                placeholder="e.g., 1, 2.5, 8, 15"
            />
            <button onClick={calculateStatistics} disabled={state.isLoading} className="w-full flex justify-center items-center gap-2 p-3 rounded-md bg-primary text-primary-content hover:bg-primary-focus disabled:bg-opacity-50">
                {state.isLoading ? <LoaderIcon /> : <SigmaIcon />}
                Calculate Statistics
            </button>
        </div>
    );
};

const UnitConverterPanel: React.FC<CalculatorProps> = ({ calculator }) => {
    const { state, setConverterInput, setConverterUnits, calculateConversion } = calculator;

    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newCategory = e.target.value as UnitCategory;
        const newUnits = UNITS[newCategory];
        setConverterUnits({ category: newCategory, from: newUnits[0], to: newUnits[1] });
    };

    useEffect(() => {
        if(state.converterInput){
            const debounce = setTimeout(() => {
                calculateConversion();
            }, 500);
            return () => clearTimeout(debounce);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state.converterInput, state.converterFromUnit, state.converterToUnit]);

    return (
        <div className="p-4 flex flex-col gap-4 flex-grow">
             <select 
                value={state.converterCategory} 
                onChange={handleCategoryChange}
                className="w-full p-3 border rounded-md bg-base-200 dark:bg-dark-base-200 border-base-300 dark:border-dark-base-300 focus:ring-primary focus:border-primary"
            >
                {Object.keys(UNITS).map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <div className="flex items-center gap-2">
                <div className="flex-1">
                    <input 
                        type="number" 
                        value={state.converterInput}
                        onChange={(e) => setConverterInput(e.target.value)}
                        className="w-full p-3 border rounded-md bg-base-200 dark:bg-dark-base-200 border-base-300 dark:border-dark-base-300 focus:ring-primary focus:border-primary"
                    />
                    <select 
                        value={state.converterFromUnit}
                        onChange={(e) => setConverterUnits({ from: e.target.value })}
                        className="w-full p-3 mt-2 border rounded-md bg-base-200 dark:bg-dark-base-200 border-base-300 dark:border-dark-base-300 focus:ring-primary focus:border-primary"
                    >
                        {UNITS[state.converterCategory].map(unit => <option key={unit} value={unit}>{unit}</option>)}
                    </select>
                </div>
                <ArrowRightIcon className="text-2xl text-primary"/>
                 <div className="flex-1">
                    <p className="w-full p-3 border rounded-md bg-base-200 dark:bg-dark-base-200 border-base-300 dark:border-dark-base-300 min-h-[48px]">{state.isLoading ? '...' : state.result}</p>
                    <select
                        value={state.converterToUnit}
                        onChange={(e) => setConverterUnits({ to: e.target.value })}
                        className="w-full p-3 mt-2 border rounded-md bg-base-200 dark:bg-dark-base-200 border-base-300 dark:border-dark-base-300 focus:ring-primary focus:border-primary"
                    >
                        {UNITS[state.converterCategory].map(unit => <option key={unit} value={unit}>{unit}</option>)}
                    </select>
                </div>
            </div>
        </div>
    );
};


export const Calculator: React.FC<CalculatorProps> = ({ calculator }) => {
  const { state, setMode } = calculator;

  const renderPanel = () => {
    switch (state.currentMode) {
      case CalculatorMode.Scientific:
        return <ScientificPanel calculator={calculator} />;
      case CalculatorMode.Statistics:
        return <StatisticsPanel calculator={calculator} />;
      case CalculatorMode.Converter:
        return <UnitConverterPanel calculator={calculator} />;
      default:
        return null;
    }
  };
  
  const ICONS: { [key in CalculatorMode]: React.ReactNode } = {
    [CalculatorMode.Scientific]: <BrainCircuitIcon />,
    [CalculatorMode.Statistics]: <SigmaIcon />,
    [CalculatorMode.Converter]: <RulerIcon />,
  };

  return (
    <div className="flex flex-col w-full max-w-md mx-auto h-full bg-base-100 dark:bg-dark-base-100 shadow-2xl rounded-lg">
      <Display state={state} />
      <div className="p-2 bg-base-200 dark:bg-dark-base-200">
        <div className="flex items-center justify-around gap-2">
            {MODES.map((mode) => (
                <ModeButton 
                    key={mode} 
                    label={mode} 
                    icon={ICONS[mode]}
                    isActive={state.currentMode === mode} 
                    onClick={() => setMode(mode)}
                />
            ))}
        </div>
      </div>
      <div className="flex-grow flex flex-col">{renderPanel()}</div>
    </div>
  );
};
