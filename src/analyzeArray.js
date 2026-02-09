export function analyzeArray(arr) {
  return {
    average: calculateAverage(arr),
    min: Math.min(...arr),
    max: Math.max(...arr),
    length: arr.length
  };
}

// Helper function to calculate average
function calculateAverage(arr) {
  const sum = arr.reduce((total, num) => total + num, 0);
  return sum / arr.length;
}