/**
 * Determines if a string has all unique characters
 * 
 * Algorithm:
 * 1. Uses a Set data structure to track encountered characters
 * 2. Iterates through each character in the string
 * 3. For each character:
 *    - If character already exists in Set, return false (duplicate found)
 *    - Otherwise, add character to Set
 * 4. If entire string is processed without duplicates, return true
 * 
 * Time Complexity: O(n) where n is string length
 * Space Complexity: O(min(n, m)) where m is character set size
 * 
 * Note: Works with any Unicode characters, not just ASCII
 * 
 * @param {string} str - The string to check for unique characters
 * @returns {boolean} - True if all characters are unique, false otherwise
 */
let isUniqueChars = (str) => {
    let char_set = new Set();
    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        if (char_set.has(char)) {
            return false;
        }
        char_set.add(char);
    }
    return true;
};

let isUniqueCharsBitVector = (str) => {
    // Initialize a 32-bit integer to use as a bit vector (all bits start at 0)
    let checker = 0;

    // Iterate through each character in the string
    for (let i = 0; i < str.length; i++) {
        // Convert character to a number 0-25 by subtracting ASCII of 'a'
        // 'a'.charCodeAt(0) = 97, so:
        // 'a' -> 97 - 97 = 0, 'b' -> 98 - 97 = 1, ..., 'z' -> 122 - 97 = 25
        let val = str.charCodeAt(i) - 'a'.charCodeAt(0);

        // Check if the bit at position 'val' is already set in checker
        // 1 << val: creates a bitmask with only the 'val'-th bit set
        // checker & (1 << val): bitwise AND to check if that bit is set
        // If result > 0, the bit was already set (character seen before)
        if ((checker & (1 << val)) > 0) {
            // Duplicate character found - return false immediately
            return false;
        }

        // Set the bit at position 'val' in checker using bitwise OR
        // This marks that we've now seen this character
        checker |= (1 << val);
    }

    // If we made it through the entire string without finding duplicates, return true
    return true;
}

/**
 * Tests the isUniqueChars function with a command-line argument
 * 
 * Usage:
 *   node 01-is-unique.js "string_to_test"
 * 
 * Example:
 *   node 01-is-unique.js "hello"    -> prints false
 *   node 01-is-unique.js "world"    -> prints true
 *   node 01-is-unique.js "abc123"   -> prints true
 * 
 * How it works:
 * - process.argv[2] gets the third command-line argument (first two are node path and script path)
 * - The argument is passed to isUniqueChars function
 * - Result (true/false) is printed to console
 * 
 * Note: Requires Node.js environment to run
 */
console.log(isUniqueChars(process.argv[2]));
