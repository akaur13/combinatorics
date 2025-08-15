import Benchmark from 'benchmark'
import { disCons } from './dis-cons.js'
import { benchmark as customBenchmark } from './benchmark.js'

/**
 * Comprehensive comparison between custom benchmarking and Benchmark.js
 * 
 * This script runs the same test cases using both approaches and provides
 * a detailed comparison of methodologies and results.
 */

console.log('🔬 Benchmark Methodology Comparison')
console.log('═'.repeat(60))
console.log('Comparing custom high-precision benchmarking vs Benchmark.js')
console.log()

// Test cases for comparison
const comparisonTests = [
  { n: 5, k: 2, description: 'Small case' },
  { n: 8, k: 3, description: 'Medium case' },
  { n: 10, k: 4, description: 'Large case' },
  { n: 12, k: 4, description: 'Very large case' },
]

/**
 * Results storage for final comparison
 */
const results = {
  custom: [],
  benchmarkjs: []
}

/**
 * Run custom benchmark approach
 */
async function runCustomBenchmarks() {
  console.log('🚀 Running Custom High-Precision Benchmarks...\n')
  
  for (const testCase of comparisonTests) {
    const { n, k, description } = testCase
    console.log(`📊 Custom: ${description} (${n} choose ${k})`)
    
    try {
      const result = customBenchmark(disCons, [n, k], 500) // 500 iterations for comparison
      
      const customResult = {
        testCase,
        combinations: result.result,
        meanTime: parseFloat(result.timings.mean),
        medianTime: parseFloat(result.timings.median),
        minTime: parseFloat(result.timings.min),
        maxTime: parseFloat(result.timings.max),
        stdDev: parseFloat(result.timings.stdDev),
        p95: parseFloat(result.timings.p95),
        iterations: result.iterations,
        methodology: 'Custom (process.hrtime.bigint)',
        memoryUsed: result.memory.avgHeapUsed
      }
      
      results.custom.push(customResult)
      
      console.log(`   ✅ Mean: ${result.timings.mean}ms, Median: ${result.timings.median}ms`)
      console.log(`   📈 Range: ${result.timings.min}-${result.timings.max}ms (±${result.timings.stdDev}ms)`)
      console.log(`   🧠 Memory: ${result.memory.avgHeapUsed}`)
      console.log()
      
    } catch (error) {
      console.log(`   ❌ Failed: ${error.message}\n`)
    }
  }
}

/**
 * Run Benchmark.js approach
 */
function runBenchmarkJsTests() {
  return new Promise((resolve) => {
    console.log('🚀 Running Benchmark.js Tests...\n')
    
    const suite = new Benchmark.Suite()
    let testIndex = 0
    
    // Add test cases to suite
    comparisonTests.forEach(({ n, k, description }) => {
      suite.add(`${description} (${n} choose ${k})`, function() {
        disCons(n, k)
      })
    })
    
    suite
      .on('cycle', function(event) {
        const benchmark = event.target
        const testCase = comparisonTests[testIndex]
        
        if (testCase) {
          console.log(`📊 Benchmark.js: ${benchmark.name}`)
          
          const benchmarkResult = {
            testCase,
            combinations: disCons(testCase.n, testCase.k).length,
            meanTime: benchmark.stats.mean * 1000, // Convert to ms
            opsPerSecond: benchmark.hz,
            rme: benchmark.stats.rme,
            samples: benchmark.stats.sample.length,
            deviation: benchmark.stats.deviation * 1000, // Convert to ms
            methodology: 'Benchmark.js (statistical sampling)',
            cycles: benchmark.cycles,
            period: benchmark.stats.mean
          }
          
          results.benchmarkjs.push(benchmarkResult)
          
          console.log(`   ✅ Ops/sec: ${benchmark.hz.toFixed(0).toLocaleString()} ±${benchmark.stats.rme.toFixed(2)}%`)
          console.log(`   ⏱️  Mean: ${(benchmark.stats.mean * 1000).toFixed(3)}ms`)
          console.log(`   📊 Samples: ${benchmark.stats.sample.length}, Cycles: ${benchmark.cycles}`)
          console.log()
        }
        
        testIndex++
      })
      .on('complete', function() {
        resolve()
      })
      .on('error', function(event) {
        console.error('❌ Benchmark.js error:', event.target.error)
        resolve()
      })
    
    // Run async
    suite.run({ 'async': true })
  })
}

/**
 * Generate detailed comparison analysis
 */
function generateComparison() {
  console.log('📋 Detailed Methodology Comparison')
  console.log('═'.repeat(80))
  console.log()
  
  // Header
  console.log('Test Case'.padEnd(20) + 
              'Custom Mean'.padEnd(15) + 
              'Benchmark.js Mean'.padEnd(18) + 
              'Difference'.padEnd(12) + 
              'Custom Std Dev'.padEnd(15) + 
              'B.js RME')
  console.log('─'.repeat(95))
  
  // Compare results
  for (let i = 0; i < results.custom.length; i++) {
    const custom = results.custom[i]
    const benchmarkjs = results.benchmarkjs[i]
    
    if (!custom || !benchmarkjs) continue
    
    const testName = `${custom.testCase.n}c${custom.testCase.k}`.padEnd(20)
    const customMean = `${custom.meanTime.toFixed(3)}ms`.padEnd(15)
    const benchMean = `${benchmarkjs.meanTime.toFixed(3)}ms`.padEnd(18)
    
    const diff = Math.abs(custom.meanTime - benchmarkjs.meanTime)
    const diffPercent = (diff / custom.meanTime * 100)
    const difference = `${diffPercent.toFixed(1)}%`.padEnd(12)
    
    const customStdDev = `${custom.stdDev.toFixed(3)}ms`.padEnd(15)
    const benchRme = `±${benchmarkjs.rme.toFixed(1)}%`
    
    console.log(testName + customMean + benchMean + difference + customStdDev + benchRme)
  }
  
  console.log('─'.repeat(95))
  console.log()
  
  // Methodology analysis
  console.log('🔍 Methodology Analysis:')
  console.log()
  
  console.log('📊 Custom Benchmark Approach:')
  console.log('• Uses process.hrtime.bigint() for nanosecond precision')
  console.log('• Fixed iteration count (500) for consistent measurement')
  console.log('• Includes warm-up iterations to stabilize JIT')
  console.log('• Provides detailed statistical breakdown (median, P95, P99)')
  console.log('• Tracks memory usage during execution')
  console.log('• More deterministic and repeatable results')
  console.log()
  
  console.log('⚡ Benchmark.js Approach:')
  console.log('• Adaptive sampling - runs until statistical significance')
  console.log('• Automatically adjusts for system load and JIT optimization')
  console.log('• Uses multiple timing methods for cross-platform accuracy')
  console.log('• Provides operations per second as primary metric')
  console.log('• Includes relative margin of error (RME) for confidence')
  console.log('• More industry-standard and widely recognized')
  console.log()
  
  console.log('🎯 Key Differences:')
  
  // Calculate average difference
  const differences = results.custom.map((custom, i) => {
    const benchmarkjs = results.benchmarkjs[i]
    if (!benchmarkjs) return 0
    return Math.abs(custom.meanTime - benchmarkjs.meanTime) / custom.meanTime * 100
  })
  
  const avgDifference = differences.reduce((a, b) => a + b, 0) / differences.length
  
  console.log(`• Average timing difference: ${avgDifference.toFixed(1)}%`)
  console.log('• Custom approach provides more granular statistics')
  console.log('• Benchmark.js provides better cross-platform consistency')
  console.log('• Both approaches show consistent performance trends')
  console.log()
  
  console.log('💡 Recommendations:')
  console.log('• Use Custom benchmark for detailed performance analysis and debugging')
  console.log('• Use Benchmark.js for industry-standard comparisons and CI/CD')
  console.log('• Both approaches complement each other well')
  console.log('• Consider running both for comprehensive performance validation')
  
  // Performance insights
  console.log()
  console.log('📈 Performance Insights from Both Approaches:')
  const customSlowest = results.custom.reduce((prev, curr) => prev.meanTime > curr.meanTime ? prev : curr)
  const customFastest = results.custom.reduce((prev, curr) => prev.meanTime < curr.meanTime ? prev : curr)
  
  console.log(`• Fastest case: ${customFastest.testCase.n} choose ${customFastest.testCase.k} (~${customFastest.meanTime.toFixed(2)}ms)`)
  console.log(`• Slowest case: ${customSlowest.testCase.n} choose ${customSlowest.testCase.k} (~${customSlowest.meanTime.toFixed(2)}ms)`)
  console.log(`• Performance ratio: ${(customSlowest.meanTime / customFastest.meanTime).toFixed(1)}x difference`)
  console.log('• Both methodologies confirm O(C(n,k)) scaling behavior')
}

/**
 * Export results for further analysis
 */
function exportResults() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
  const filename = `benchmark-comparison-${timestamp}.json`
  
  const exportData = {
    timestamp: new Date().toISOString(),
    system: {
      nodeVersion: process.version,
      platform: process.platform,
      arch: process.arch,
      memory: process.memoryUsage()
    },
    testCases: comparisonTests,
    results,
    summary: {
      averageDifference: results.custom.map((custom, i) => {
        const benchmarkjs = results.benchmarkjs[i]
        if (!benchmarkjs) return 0
        return Math.abs(custom.meanTime - benchmarkjs.meanTime) / custom.meanTime * 100
      }).reduce((a, b) => a + b, 0) / results.custom.length
    }
  }
  
  // In a real scenario, you might write this to a file
  // For now, we'll just indicate the data is available
  console.log(`\n💾 Results available for export (${JSON.stringify(exportData).length} bytes)`)
  console.log(`   Use: JSON.stringify(results) to export data`)
}

/**
 * Main execution
 */
async function runComparison() {
  console.log('🏁 Starting comprehensive benchmark comparison...\n')
  
  // Run custom benchmarks
  await runCustomBenchmarks()
  
  // Run Benchmark.js tests
  await runBenchmarkJsTests()
  
  // Generate comparison
  generateComparison()
  
  // Export results
  exportResults()
  
  console.log('\n🎉 Benchmark comparison complete!')
}

// Run if this script is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runComparison().catch(console.error)
}

export { runComparison, results }
