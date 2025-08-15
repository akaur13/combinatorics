/**
 * Calculate factorial of a number
 * @param {number} n - The number to calculate factorial for
 * @returns {number} - The factorial of n
 */
// function factorial(n) {
//     if (n <= 1) return 1;
//     return n * factorial(n - 1);
// }

// /**
//  * Calculate factorial iteratively (more efficient for large numbers)
//  * @param {number} n - The number to calculate factorial for
//  * @returns {number} - The factorial of n
//  */
// function factorialIterative(n) {
//     if (n <= 1) return 1;
//     let result = 1;
//     for (let i = 2; i <= n; i++) {
//         result *= i;
//     }
//     return result;
// }

// /**
//  * Calculate combinations (n choose m) using factorial method
//  * Formula: C(n,m) = n! / (m! * (n-m)!)
//  * @param {number} n - Total number of players
//  * @param {number} m - Number of winners (must be < n)
//  * @returns {number} - Number of combinations
//  */
// function combinations(n, m) {
//     if (m < 0 || m > n) {
//         throw new Error(`Invalid input: m (${m}) must be between 0 and n (${n})`);
//     }
    
//     if (m === 0 || m === n) return 1;
    
//     // Use the smaller value to optimize calculation
//     // C(n,m) = C(n, n-m)
//     if (m > n - m) {
//         m = n - m;
//     }
    
//     return factorialIterative(n) / (factorialIterative(m) * factorialIterative(n - m));
// }

// /**
//  * Calculate combinations more efficiently without calculating full factorials
//  * This avoids overflow issues with large numbers
//  * @param {number} n - Total number of players
//  * @param {number} m - Number of winners (must be < n)
//  * @returns {number} - Number of combinations
//  */
// function combinationsOptimized(n, m) {
//     if (m < 0 || m > n) {
//         throw new Error(`Invalid input: m (${m}) must be between 0 and n (${n})`);
//     }
    
//     if (m === 0 || m === n) return 1;
    
//     // Use the smaller value to optimize calculation
//     if (m > n - m) {
//         m = n - m;
//     }
    
//     let result = 1;
//     for (let i = 0; i < m; i++) {
//         result = result * (n - i) / (i + 1);
//     }
    
//     return Math.round(result); // Round to handle floating point precision
// }

/**
 * Generate all possible combinations of m winners from n players
 * @param {number} n - Total number of players
 * @param {number} m - Number of winners (must be < n)
 * @returns {Array<Array<number>>} - Array of all possible combinations
 */
function generateAllCombinations(n, m) {
    if (m < 0 || m > n) {
        throw new Error(`Invalid input: m (${m}) must be between 0 and n (${n})`);
    }
    
    const players = Array.from({length: n}, (_, i) => i + 1);
    const result = [];
    
    function backtrack(start, currentCombination) {
        if (currentCombination.length === m) {
            result.push([...currentCombination]);
            return;
        }
        
        for (let i = start; i < n; i++) {
            currentCombination.push(players[i]);
            backtrack(i + 1, currentCombination);
            currentCombination.pop();
        }
    }
    
    backtrack(0, []);
    return result;
}

/**
 * Generate combinations with player names
 * @param {Array<string>} playerNames - Array of player names
 * @param {number} m - Number of winners
 * @returns {Array<Array<string>>} - Array of all possible combinations with names
 */
function generateCombinationsWithNames(playerNames, m) {
    const n = playerNames.length;
    if (m < 0 || m > n) {
        throw new Error(`Invalid input: m (${m}) must be between 0 and n (${n})`);
    }
    
    const result = [];
    
    function backtrack(start, currentCombination) {
        if (currentCombination.length === m) {
            result.push([...currentCombination]);
            return;
        }
        
        for (let i = start; i < n; i++) {
            currentCombination.push(playerNames[i]);
            backtrack(i + 1, currentCombination);
            currentCombination.pop();
        }
    }
    
    backtrack(0, []);
    return result;
}

// Example usage and testing
function testCombinations() {
    console.log("=== Combination Calculator Tests ===\n");
    
    // Test cases
    const testCases = [
        {n: 5, m: 2, description: "5 players, 2 winners"},
        {n: 10, m: 3, description: "10 players, 3 winners"},
        {n: 8, m: 4, description: "8 players, 4 winners"},
        {n: 6, m: 1, description: "6 players, 1 winner"},
    ];
    
    testCases.forEach(({n, m, description}) => {
        console.log(`${description}:`);
        // console.log(`  Number of combinations: ${combinationsOptimized(n, m)}`);
        
        if (n <= 6 && m <= 3) { // Only show actual combinations for small numbers
            const allCombinations = generateAllCombinations(n, m);
            console.log(`  All combinations: ${JSON.stringify(allCombinations)}`);
        }
        console.log();
    });
    
    // Test with player names
    console.log("=== With Player Names ===");
    const players = ["Alice", "Bob", "Charlie", "David", "Eve"];
    const winnerCombinations = generateCombinationsWithNames(players, 2);
    console.log(`Players: ${players.join(", ")}`);
    console.log(`All possible 2-winner combinations:`);
    winnerCombinations.forEach((combo, index) => {
        console.log(`  ${index + 1}: ${combo.join(" & ")}`);
    });
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        // combinations,
        // combinationsOptimized,
        generateAllCombinations,
        generateCombinationsWithNames,
        testCombinations
    };
}

// Run tests if this file is executed directly
if (typeof require !== 'undefined' && require.main === module) {
    testCombinations();
} 