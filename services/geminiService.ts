
import { GoogleGenAI, Type } from "@google/genai";
import type { StatisticsResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

export const calculateExpression = async (expression: string, decimalPlaces: number): Promise<string> => {
  try {
    const prompt = `Calculate the following mathematical expression and provide only the numerical answer. Round the result to ${decimalPlaces} decimal places if it is not an integer. Expression: "${expression}"`;
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    const resultText = response.text.trim();
    if (isNaN(parseFloat(resultText))) {
      return "Error: Invalid expression";
    }
    return resultText;
  } catch (error) {
    console.error("Gemini API error in calculateExpression:", error);
    return "Error";
  }
};

export const getStatistics = async (numbers: number[], decimalPlaces: number): Promise<StatisticsResult> => {
    if (numbers.length === 0) {
        return { error: "No numbers provided." };
    }
  try {
    const prompt = `Given the dataset [${numbers.join(', ')}], calculate the mean, median, mode, standard deviation, and variance. Round all results to ${decimalPlaces} decimal places.`;
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mean: { type: Type.NUMBER },
            median: { type: Type.NUMBER },
            mode: { type: Type.ARRAY, items: { type: Type.NUMBER } },
            standardDeviation: { type: Type.NUMBER },
            variance: { type: Type.NUMBER },
          },
        },
      }
    });

    const result = JSON.parse(response.text);
    return result as StatisticsResult;
  } catch (error) {
    console.error("Gemini API error in getStatistics:", error);
    return { error: "Failed to calculate statistics." };
  }
};

export const convertUnits = async (value: number, fromUnit: string, toUnit: string, decimalPlaces: number): Promise<string> => {
    try {
        const prompt = `Convert ${value} ${fromUnit} to ${toUnit}. Provide only the numerical answer, rounded to ${decimalPlaces} decimal places.`;
        const response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: prompt,
        });
        const resultText = response.text.trim();
        if (isNaN(parseFloat(resultText))) {
          return "Error: Invalid conversion";
        }
        return resultText;
    } catch (error) {
        console.error("Gemini API error in convertUnits:", error);
        return "Error";
    }
};
