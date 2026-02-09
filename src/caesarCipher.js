export function caesarCipher(str, shift) {
  // Normalize shift to 0-25 range
  shift = shift % 26;
  
  return str
    .split('')
    .map(char => shiftChar(char, shift))
    .join('');
}

// Helper function - shifts a single character
function shiftChar(char, shift) {
  // Check if it's a letter
  if (!isLetter(char)) {
    return char; // Return unchanged if not a letter
  }
  
  const isUpperCase = char === char.toUpperCase();
  const baseCode = isUpperCase ? 65 : 97; // 'A' or 'a'
  
  // Get position in alphabet (0-25)
  const charPosition= char.charCodeAt(0) - baseCode;
  
  // Shift and wrap around
  const shiftedPosition = (charPosition + shift) % 26;
  
  // Convert back to character
  return String.fromCharCode(shiftedPosition + baseCode);
}

// Helper function - checks if character is a letter
function isLetter(char) {
  return /[a-zA-Z]/.test(char);
}