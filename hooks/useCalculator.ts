
import { useReducer, useCallback } from 'react';
import { calculateExpression, getStatistics, convertUnits } from '../services/geminiService';
import { CalculatorMode } from '../types';
import type { HistoryItem, Settings, StatisticsResult, UnitCategory } from '../types';

interface CalculatorState {
  displayValue: string;
  result: string;
  history: HistoryItem[];
  currentMode: CalculatorMode;
  settings: Settings;
  isLoading: boolean;
  error: string | null;
  statsInput: string;
  statsResult: StatisticsResult | null;
  converterInput: string;
  converterFromUnit: string;
  converterToUnit: string;
  converterCategory: UnitCategory;
}

type Action =
  | { type: 'SET_MODE'; payload: CalculatorMode }
  | { type: 'UPDATE_SETTINGS'; payload: Settings }
  | { type: 'BUTTON_PRESS'; payload: string }
  | { type: 'SET_DISPLAY'; payload: string }
  | { type: 'CALCULATE_START' }
  | { type: 'CALCULATE_SUCCESS'; payload: { expression: string; result: string } }
  | { type: 'CALCULATE_ERROR'; payload: string }
  | { type: 'STATS_CALC_SUCCESS'; payload: { result: StatisticsResult, input: string } }
  | { type: 'CONVERTER_CALC_SUCCESS'; payload: { result: string, expression: string } }
  | { type: 'CLEAR_HISTORY' }
  | { type: 'RECALL_HISTORY'; payload: HistoryItem }
  | { type: 'UPDATE_STATS_INPUT'; payload: string }
  | { type: 'UPDATE_CONVERTER_INPUT'; payload: string }
  | { type: 'UPDATE_CONVERTER_UNITS'; payload: { from?: string; to?: string; category?: UnitCategory } };

const initialState: CalculatorState = {
  displayValue: '',
  result: '',
  history: [],
  currentMode: CalculatorMode.Scientific,
  settings: { theme: 'dark', decimalPlaces: 4 },
  isLoading: false,
  error: null,
  statsInput: '',
  statsResult: null,
  converterInput: '1',
  converterFromUnit: 'Meters',
  converterToUnit: 'Feet',
  converterCategory: 'Length',
};

const calculatorReducer = (state: CalculatorState, action: Action): CalculatorState => {
  switch (action.type) {
    case 'SET_MODE':
      return { ...state, currentMode: action.payload, displayValue: '', result: '', error: null, statsResult: null };
    case 'UPDATE_SETTINGS':
      return { ...state, settings: action.payload };
    case 'BUTTON_PRESS':
        switch(action.payload) {
            case 'C': return {...state, displayValue: '', result: '', error: null};
            case 'Del': return {...state, displayValue: state.displayValue.slice(0, -1)};
            case '=': return state; // handled by async action
            default: return {...state, displayValue: state.displayValue + action.payload, result: ''};
        }
    case 'SET_DISPLAY':
        return {...state, displayValue: action.payload };
    case 'CALCULATE_START':
      return { ...state, isLoading: true, error: null };
    case 'CALCULATE_SUCCESS': {
      const newHistoryItem: HistoryItem = { id: Date.now().toString(), ...action.payload, mode: state.currentMode };
      return { ...state, isLoading: false, result: action.payload.result, displayValue: action.payload.result, history: [newHistoryItem, ...state.history] };
    }
    case 'CALCULATE_ERROR':
      return { ...state, isLoading: false, error: action.payload, result: action.payload };
    case 'STATS_CALC_SUCCESS': {
        const expression = `Stats for: [${action.payload.input}]`;
        const resultString = JSON.stringify(action.payload.result, null, 2);
        const newHistoryItem: HistoryItem = { id: Date.now().toString(), expression, result: resultString, mode: CalculatorMode.Statistics };
        return { ...state, isLoading: false, statsResult: action.payload.result, history: [newHistoryItem, ...state.history] };
    }
    case 'CONVERTER_CALC_SUCCESS': {
        const newHistoryItem: HistoryItem = { id: Date.now().toString(), ...action.payload, mode: CalculatorMode.Converter };
        return { ...state, isLoading: false, result: action.payload.result, history: [newHistoryItem, ...state.history]};
    }
    case 'CLEAR_HISTORY':
      return { ...state, history: [] };
    case 'RECALL_HISTORY':
      return { 
        ...state, 
        currentMode: action.payload.mode,
        displayValue: action.payload.expression,
        result: action.payload.result,
        statsResult: action.payload.mode === CalculatorMode.Statistics ? JSON.parse(action.payload.result) : null,
      };
    case 'UPDATE_STATS_INPUT':
        return {...state, statsInput: action.payload};
    case 'UPDATE_CONVERTER_INPUT':
        return {...state, converterInput: action.payload};
    case 'UPDATE_CONVERTER_UNITS':
        const { from, to, category } = action.payload;
        return { ...state, converterFromUnit: from ?? state.converterFromUnit, converterToUnit: to ?? state.converterToUnit, converterCategory: category ?? state.converterCategory, result: '' };
    default:
      return state;
  }
};

export const useCalculator = () => {
  const [state, dispatch] = useReducer(calculatorReducer, initialState);

  const setMode = useCallback((mode: CalculatorMode) => dispatch({ type: 'SET_MODE', payload: mode }), []);
  const updateSettings = useCallback((settings: Settings) => dispatch({ type: 'UPDATE_SETTINGS', payload: settings }), []);
  const clearHistory = useCallback(() => dispatch({ type: 'CLEAR_HISTORY' }), []);
  const recallHistory = useCallback((item: HistoryItem) => dispatch({ type: 'RECALL_HISTORY', payload: item }), []);
  const handleButtonPress = useCallback((value: string) => dispatch({ type: 'BUTTON_PRESS', payload: value }), []);
  const setDisplayValue = useCallback((value: string) => dispatch({ type: 'SET_DISPLAY', payload: value }), []);
  const setStatsInput = useCallback((value: string) => dispatch({ type: 'UPDATE_STATS_INPUT', payload: value }), []);
  const setConverterInput = useCallback((value: string) => dispatch({ type: 'UPDATE_CONVERTER_INPUT', payload: value }), []);
  const setConverterUnits = useCallback((payload: { from?: string; to?: string; category?: UnitCategory }) => dispatch({ type: 'UPDATE_CONVERTER_UNITS', payload }), []);


  const calculateScientific = useCallback(async () => {
    if (!state.displayValue || state.isLoading) return;
    dispatch({ type: 'CALCULATE_START' });
    try {
      const result = await calculateExpression(state.displayValue, state.settings.decimalPlaces);
      if (result.startsWith('Error')) {
        dispatch({ type: 'CALCULATE_ERROR', payload: result });
      } else {
        dispatch({ type: 'CALCULATE_SUCCESS', payload: { expression: state.displayValue, result } });
      }
    } catch (e) {
      dispatch({ type: 'CALCULATE_ERROR', payload: 'Calculation failed' });
    }
  }, [state.displayValue, state.isLoading, state.settings.decimalPlaces]);

  const calculateStatistics = useCallback(async () => {
    const numbers = state.statsInput.split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
    if (numbers.length === 0 || state.isLoading) return;
    dispatch({ type: 'CALCULATE_START' });
    try {
        const result = await getStatistics(numbers, state.settings.decimalPlaces);
        if (result.error) {
            dispatch({ type: 'CALCULATE_ERROR', payload: result.error });
        } else {
            dispatch({ type: 'STATS_CALC_SUCCESS', payload: { result, input: state.statsInput } });
        }
    } catch (e) {
        dispatch({ type: 'CALCULATE_ERROR', payload: 'Statistics calculation failed' });
    }
  }, [state.statsInput, state.isLoading, state.settings.decimalPlaces]);
  
  const calculateConversion = useCallback(async () => {
    const value = parseFloat(state.converterInput);
    if(isNaN(value) || state.isLoading) return;
    dispatch({ type: 'CALCULATE_START' });
    try {
        const result = await convertUnits(value, state.converterFromUnit, state.converterToUnit, state.settings.decimalPlaces);
        if (result.startsWith('Error')) {
            dispatch({ type: 'CALCULATE_ERROR', payload: result });
        } else {
            const expression = `${value} ${state.converterFromUnit} → ${state.converterToUnit}`;
            dispatch({ type: 'CONVERTER_CALC_SUCCESS', payload: { result, expression } });
        }
    } catch (e) {
        dispatch({ type: 'CALCULATE_ERROR', payload: 'Conversion failed' });
    }
  }, [state.converterInput, state.converterFromUnit, state.converterToUnit, state.isLoading, state.settings.decimalPlaces]);

  return {
    state,
    setMode,
    updateSettings,
    clearHistory,
    recallHistory,
    handleButtonPress,
    setDisplayValue,
    setStatsInput,
    setConverterInput,
    setConverterUnits,
    calculateScientific,
    calculateStatistics,
    calculateConversion,
  };
};
