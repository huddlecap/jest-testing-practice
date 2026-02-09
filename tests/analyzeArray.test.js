import { analyzeArray } from '../src/analyzeArray.js';

describe('analyzeArray', () => {
  
  test('analyzes a basic array of numbers', () => {
    const result = analyzeArray([1, 8, 3, 4, 2, 6]);
    expect(result).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6
    });
  });

  test('handles single element array', () => {
    const result = analyzeArray([5]);
    expect(result).toEqual({
      average: 5,
      min: 5,
      max: 5,
      length: 1
    });
  });

  test('handles negative numbers', () => {
    const result = analyzeArray([-5, -2, -10, -1]);
    expect(result).toEqual({
      average: -4.5,
      min: -10,
      max: -1,
      length: 4
    });
  });

  test('handles decimals in average', () => {
    const result = analyzeArray([1, 2, 3]);
    expect(result.average).toBeCloseTo(2, 1);
    expect(result.min).toBe(1);
    expect(result.max).toBe(3);
    expect(result.length).toBe(3);
  });

  test('handles array with duplicates', () => {
    const result = analyzeArray([5, 5, 5, 5]);
    expect(result).toEqual({
      average: 5,
      min: 5,
      max: 5,
      length: 4
    });
  });

  test('handles mixed positive and negative', () => {
    const result = analyzeArray([-3, 0, 3, 6]);
    expect(result).toEqual({
      average: 1.5,
      min: -3,
      max: 6,
      length: 4
    });
  });
});