// FIX: Changed `import type` to a regular import for `CalculatorMode` because it is an enum, which is used as a value at runtime. `Unit` remains a type-only import.
import { CalculatorMode, type Unit } from './types';

export const MODES: CalculatorMode[] = [
  CalculatorMode.Scientific,
  CalculatorMode.Statistics,
  CalculatorMode.Converter,
];

export const SCIENTIFIC_BUTTONS = [
  ['(', ')', '√', '^'],
  ['sin', 'cos', 'tan', 'log'],
  ['7', '8', '9', '/'],
  ['4', '5', '6', '*'],
  ['1', '2', '3', '-'],
  ['0', '.', 'C', '+'],
  ['=', 'Del'],
];

export const UNITS: Unit = {
    Length: ['Meters', 'Kilometers', 'Miles', 'Feet', 'Inches'],
    Mass: ['Kilograms', 'Grams', 'Pounds', 'Ounces'],
    Temperature: ['Celsius', 'Fahrenheit', 'Kelvin'],
};