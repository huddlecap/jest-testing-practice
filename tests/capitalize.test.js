import {capitalize} from '../src/capitalize.js';

test('capitalizes the first character of a string', () => {
    expect(capitalize('hello')).toBe('Hello');
});
test('handles already capitalized strings',() => {
    expect(capitalize('Hello')).toBe('Hello');
});
test('handles single character strings',() => {
    expect(capitalize('a')).toBe('A');
});
test('handles empty strings',() => {
    expect(capitalize('')).toBe('');
});