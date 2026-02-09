import { caesarCipher } from '../src/caesarCipher.js';

describe('caesarCipher', () => {
  
  test('shifts lowercase letters correctly', () => {
    expect(caesarCipher('abc', 3)).toBe('def');
  });

  test('shifts uppercase letters correctly', () => {
    expect(caesarCipher('ABC', 3)).toBe('DEF');
  });

  test('wraps from z to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });

  test('wraps from Z to A', () => {
    expect(caesarCipher('XYZ', 3)).toBe('ABC');
  });

  test('preserves case in mixed strings', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  });

  test('preserves punctuation', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
  });

  test('preserves spaces', () => {
    expect(caesarCipher('Hello World', 3)).toBe('Khoor Zruog');
  });

  test('handles numbers and special characters', () => {
    expect(caesarCipher('Test123!@#', 5)).toBe('Yjxy123!@#');
  });

  test('handles zero shift', () => {
    expect(caesarCipher('Hello', 0)).toBe('Hello');
  });

  test('handles large shift values', () => {
    expect(caesarCipher('abc', 29)).toBe('def'); // 29 % 26 = 3
  });
});