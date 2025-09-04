
export enum CalculatorMode {
  Scientific = 'Scientific',
  Statistics = 'Statistics',
  Converter = 'Converter',
}

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  mode: CalculatorMode;
}

export interface Settings {
  theme: 'light' | 'dark';
  decimalPlaces: number;
}

export interface StatisticsResult {
    mean?: number;
    median?: number;
    mode?: number[];
    standardDeviation?: number;
    variance?: number;
    error?: string;
}

export type UnitCategory = 'Length' | 'Mass' | 'Temperature';

export type Unit = {
  [key in UnitCategory]: string[];
};
