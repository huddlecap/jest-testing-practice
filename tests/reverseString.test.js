import { reverseString } from '../src/reverseString.js';

test('reverses a simple string', () => {
  expect(reverseString('hello')).toBe('olleh');
});

test('reverses a string with spaces', () => {
  expect(reverseString('hello world')).toBe('dlrow olleh');
});

test('handles single character', () => {
  expect(reverseString('a')).toBe('a');
});

test('handles empty string', () => {
  expect(reverseString('')).toBe('');
});

test('reverses strings with numbers', () => {
  expect(reverseString('abc123')).toBe('321cba');
});