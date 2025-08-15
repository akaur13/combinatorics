/**
 * Generate all possible combinations of m winners from n players
 * using backtracking algo
 * @param {number} players - Total number of players (≥ 2)
 * @param {number} minWins - Number of winners (must be ≥ 1 and ≤ numberOfOutcomes)
 * @returns {Array<Array<number>>} - Array of all possible combinations
 */
export const disCons = (players, minWins) => {
  
    if (minWins < 1 || minWins > players) return []
  
    const allWinningDisjunct = Array.from({ length: players }, (_, i) => ({ outcomeIdx: i, toWin: true }))
    if(minWins === players) return [ allWinningDisjunct ]
  
    const nonAllWinDisjuncts = []
    const currentConjunctIndices = []
  
    const generateNonAllWinConjunctsFromIdx = (startIndex) => {
      if (currentConjunctIndices.length === minWins){
        const disjunct = []
  
        // generate a disjunction with all outcomes even if they are not all winning to ensure the disjunct is mutually exclusive to the other disjuncts
        for (let outcomeIdx = 0; outcomeIdx < players; outcomeIdx++){
          disjunct.push({ outcomeIdx, toWin: currentConjunctIndices.includes(outcomeIdx) })
        }
        nonAllWinDisjuncts.push(disjunct)
        return
      }
  
      for (let i = startIndex; i < players; i++){
        currentConjunctIndices.push(i)
        generateNonAllWinConjunctsFromIdx(i + 1)
        currentConjunctIndices.pop()
      }
    }
  
    generateNonAllWinConjunctsFromIdx(0)
  
    return [
      ...nonAllWinDisjuncts,
      // Also include the all-win disjunct
      allWinningDisjunct,
    ]
  
    // if (eachOutcomeWins < 1 || eachOutcomeWins > numberOfOutcomes) return []
  
    // const result = []
    // const currentWinners = []
  
    // const backtrack = (startIndex) => {
    //   if (currentWinners.length === eachOutcomeWins){
    //     const winnerSet = new Set(currentWinners)
    //     const cons = []
    //     for (let j = 0; j < numberOfOutcomes; j++){
    //       cons.push({ playerIndex: j, wins: winnerSet.has(j) })
    //     }
    //     result.push(cons)
    //     return
    //   }
    //   for (let i = startIndex; i < numberOfOutcomes; i++){
    //     currentWinners.push(i)
    //     backtrack(i + 1)
    //     currentWinners.pop()
    //   }
    // }
  
    // backtrack(0)
    // // EMC offerings require picking n selections where at least m, n ≥ m, must win
    // // So we need to include the all-true case for the case where eachOutcomeWins is not equal to numberOfOutcomes
    // if (eachOutcomeWins !== numberOfOutcomes){
    //   const allTrue = []
    //   for (let j = 0; j < numberOfOutcomes; j++){
    //     allTrue.push({ playerIndex: j, wins: true })
    //   }
    //   result.push(allTrue)
    // }
    // return result
  }
  
  console.log(disCons(5, 2))

// Simple performance test
console.log('\n--- Simple Performance Test ---')
const testCases = [
  [3, 2],
  [5, 2],
  [5, 3],
  [6, 3], 
  [8, 3],
  [10, 4]
]

testCases.forEach(([n, k]) => {
  console.time(`disCons(${n}, ${k})`)
  const result = disCons(n, k)
  console.timeEnd(`disCons(${n}, ${k})`)
  console.log(`  Result: ${result.length} combinations\n`)
})