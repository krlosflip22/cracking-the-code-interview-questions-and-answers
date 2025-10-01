/**
 * Checks if two strings are permutations of each other by comparing character frequencies.
 * @param {string} str1 - The first input string.
 * @param {string} str2 - The second input string.
 * @returns {boolean} True if the strings are permutations, otherwise false.
 */
let checkPermutation = (str1, str2) => {
  // Early exit: strings of different lengths cannot be permutations
  if (str1.length !== str2.length) return false;

  // Create a simple map to store character counts (for 128 ASCII characters)
  const charCount = new Array(128).fill(0);

  // Count characters from first string (increment counts)
  for (let i = 0; i < str1.length; i++) {
    const code = str1.charCodeAt(i);
    charCount[code]++;
  }

  // Verify characters from second string (decrement counts)
  for (let i = 0; i < str2.length; i++) {
    const code = str2.charCodeAt(i);
    charCount[code]--;
    // If count drops below zero, we found a character mismatch
    if (charCount[code] < 0) return false;
  }

  return true;
};

console.log(checkPermutation(process.argv[2], process.argv[3]));