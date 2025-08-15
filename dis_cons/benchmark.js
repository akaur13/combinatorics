import { disCons } from './dis-cons.js'

/**
 * High-precision benchmark function
 * @param {Function} fn - Function to benchmark
 * @param {Array} args - Arguments to pass to the function
 * @param {number} iterations - Number of iterations to run
 * @returns {Object} Benchmark results
 */
function benchmark(fn, args, iterations = 100) {
  const times = []
  const memoryUsages = []
  let result = null
  
  // Warm up
  for (let i = 0; i < Math.min(10, iterations); i++) {
    fn(...args)
  }
  
  // Force garbage collection if available
  if (global.gc) {
    global.gc()
  }
  
  for (let i = 0; i < iterations; i++) {
    const memBefore = process.memoryUsage()
    const start = process.hrtime.bigint()
    
    result = fn(...args)
    
    const end = process.hrtime.bigint()
    const memAfter = process.memoryUsage()
    
    const timeNs = Number(end - start)
    times.push(timeNs / 1e6) // Convert to milliseconds
    
    memoryUsages.push({
      heapUsed: memAfter.heapUsed - memBefore.heapUsed,
      heapTotal: memAfter.heapTotal - memBefore.heapTotal,
      external: memAfter.external - memBefore.external
    })
  }
  
  // Statistical calculations
  times.sort((a, b) => a - b)
  const sum = times.reduce((a, b) => a + b, 0)
  const mean = sum / times.length
  const median = times[Math.floor(times.length / 2)]
  const min = times[0]
  const max = times[times.length - 1]
  
  // Calculate standard deviation
  const variance = times.reduce((acc, time) => acc + Math.pow(time - mean, 2), 0) / times.length
  const stdDev = Math.sqrt(variance)
  
  // Percentiles
  const p95 = times[Math.floor(times.length * 0.95)]
  const p99 = times[Math.floor(times.length * 0.99)]
  
  // Memory stats
  const avgHeapUsed = memoryUsages.reduce((acc, mem) => acc + mem.heapUsed, 0) / memoryUsages.length
  const maxHeapUsed = Math.max(...memoryUsages.map(mem => mem.heapUsed))
  
  return {
    args,
    result: result ? result.length : 0,
    iterations,
    timings: {
      mean: mean.toFixed(3),
      median: median.toFixed(3),
      min: min.toFixed(3),
      max: max.toFixed(3),
      stdDev: stdDev.toFixed(3),
      p95: p95.toFixed(3),
      p99: p99.toFixed(3)
    },
    memory: {
      avgHeapUsed: (avgHeapUsed / 1024 / 1024).toFixed(2) + ' MB',
      maxHeapUsed: (maxHeapUsed / 1024 / 1024).toFixed(2) + ' MB'
    }
  }
}

/**
 * Run comprehensive benchmarks for disCons function
 */
function runBenchmarks() {
  console.log('🚀 Running comprehensive benchmarks for disCons function...\n')
  
  const testCases = [
    // [numberOfOutcomes, eachOutcomeWins, iterations, description]
    [5, 2, 1000, 'Small case: 5 choose 2'],
    [6, 3, 1000, 'Medium case: 6 choose 3'], 
    [7, 3, 500, 'Medium case: 7 choose 3'],
    [8, 3, 300, 'Larger case: 8 choose 3'],
    [8, 4, 200, 'Balanced case: 8 choose 4'],
    [10, 3, 100, 'Large case: 10 choose 3'],
    [10, 4, 50, 'Large case: 10 choose 4'],
    [12, 4, 20, 'Very large case: 12 choose 4'],
    [10, 1, 1000, 'Edge case: 10 choose 1'],
    [10, 10, 1000, 'Edge case: 10 choose 10'],
  ]
  
  const results = []
  
  testCases.forEach(([n, k, iterations, description]) => {
    console.log(`📊 Testing: ${description}`)
    console.log(`   Parameters: n=${n}, k=${k}, iterations=${iterations}`)
    
    try {
      const result = benchmark(disCons, [n, k], iterations)
      results.push({ description, ...result })
      
      console.log(`   ✅ Results: ${result.result} combinations`)
      console.log(`   ⏱️  Timing: avg=${result.timings.mean}ms, median=${result.timings.median}ms`)
      console.log(`   📈 Range: ${result.timings.min}ms - ${result.timings.max}ms (±${result.timings.stdDev}ms)`)
      console.log(`   🧠 Memory: avg=${result.memory.avgHeapUsed}, max=${result.memory.maxHeapUsed}`)
      console.log(`   📊 P95=${result.timings.p95}ms, P99=${result.timings.p99}ms\n`)
    } catch (error) {
      console.log(`   ❌ Error: ${error.message}\n`)
    }
  })
  
  // Summary
  console.log('📋 Benchmark Summary:')
  console.log('─'.repeat(80))
  console.log('Case'.padEnd(25) + 'Combinations'.padEnd(15) + 'Avg Time'.padEnd(12) + 'Memory')
  console.log('─'.repeat(80))
  
  results.forEach(result => {
    const caseStr = `${result.description}`.padEnd(25)
    const combStr = `${result.result}`.padEnd(15)
    const timeStr = `${result.timings.mean}ms`.padEnd(12)
    const memStr = result.memory.avgHeapUsed
    console.log(caseStr + combStr + timeStr + memStr)
  })
  
  console.log('─'.repeat(80))
  
  // Complexity analysis
  console.log('\n🔬 Complexity Analysis:')
  console.log('The disCons function generates C(n,k) + 1 combinations where:')
  console.log('- C(n,k) = n! / (k! * (n-k)!) is the binomial coefficient')
  console.log('- The +1 accounts for the "all winners" case when k ≠ n')
  console.log('- Time complexity: O(C(n,k) * n) due to generating each combination')
  console.log('- Space complexity: O(C(n,k) * n) for storing all combinations')
}

// Performance profiling function
function profilePerformance(n, k, duration = 5000) {
  console.log(`\n🔍 Performance Profile: disCons(${n}, ${k}) for ${duration}ms`)
  console.log('─'.repeat(50))
  
  const startTime = Date.now()
  let iterations = 0
  let totalTime = 0
  
  while (Date.now() - startTime < duration) {
    const start = process.hrtime.bigint()
    disCons(n, k)
    const end = process.hrtime.bigint()
    
    totalTime += Number(end - start) / 1e6
    iterations++
  }
  
  const actualDuration = Date.now() - startTime
  const avgTime = totalTime / iterations
  const opsPerSecond = (iterations / actualDuration * 1000).toFixed(0)
  
  console.log(`Iterations: ${iterations}`)
  console.log(`Average time: ${avgTime.toFixed(3)}ms`)
  console.log(`Operations per second: ${opsPerSecond}`)
  console.log(`Total time in function: ${totalTime.toFixed(2)}ms`)
  console.log(`CPU utilization: ${(totalTime / actualDuration * 100).toFixed(1)}%`)
}

// Export for use in other scripts
export { benchmark, runBenchmarks, profilePerformance }

// Run benchmarks if this script is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  // Check if --expose-gc flag is used
  if (!global.gc) {
    console.log('⚠️  For more accurate memory measurements, run with: node --expose-gc benchmark.js\n')
  }
  
  runBenchmarks()
  
  // Profile a specific case
  profilePerformance(8, 3, 3000)
} 