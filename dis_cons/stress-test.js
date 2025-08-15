import { disCons } from './dis-cons.js'
import { benchmark, profilePerformance } from './benchmark.js'

/**
 * Stress test runner for disCons function
 */
class StressTest {
  constructor() {
    this.results = []
    this.maxMemoryUsed = 0
    this.failures = []
  }

  /**
   * Monitor memory usage during test
   */
  monitorMemory() {
    const usage = process.memoryUsage()
    if (usage.heapUsed > this.maxMemoryUsed) {
      this.maxMemoryUsed = usage.heapUsed
    }
  }

  /**
   * Test edge cases that might cause issues
   */
  testEdgeCases() {
    console.log('🧪 Testing Edge Cases...\n')
    
    const edgeCases = [
      { n: 1, k: 1, description: 'Minimal case: 1 choose 1' },
      { n: 2, k: 1, description: 'Simple case: 2 choose 1' },
      { n: 2, k: 2, description: 'All winners: 2 choose 2' },
      { n: 15, k: 1, description: 'Large n, small k: 15 choose 1' },
      { n: 15, k: 15, description: 'Large n, k=n: 15 choose 15' },
      { n: 0, k: 0, description: 'Zero case: 0 choose 0' },
      { n: 5, k: 0, description: 'Zero winners: 5 choose 0' },
      { n: 3, k: 5, description: 'Invalid: k > n' },
    ]

    edgeCases.forEach((testCase) => {
      const { n, k, description } = testCase
      
      try {
        console.log(`Testing: ${description}`)
        const start = process.hrtime.bigint()
        const result = disCons(n, k)
        const end = process.hrtime.bigint()
        
        const timeMs = Number(end - start) / 1e6
        
        console.log(`  ✅ Result: ${result.length} combinations in ${timeMs.toFixed(3)}ms`)
        
        // Validate result structure
        if (result.length > 0) {
          const firstCombo = result[0]
          if (!Array.isArray(firstCombo) || firstCombo.length !== n) {
            throw new Error(`Invalid result structure: expected array of length ${n}`)
          }
          
          // Check that each combination has correct structure
          firstCombo.forEach((item, index) => {
            if (typeof item.playerIndex !== 'number' || typeof item.wins !== 'boolean') {
              throw new Error(`Invalid combination structure at index ${index}`)
            }
          })
        }
        
        this.results.push({ ...testCase, success: true, combinations: result.length, timeMs })
        
      } catch (error) {
        console.log(`  ❌ Failed: ${error.message}`)
        this.failures.push({ ...testCase, error: error.message })
        this.results.push({ ...testCase, success: false, error: error.message })
      }
      
      this.monitorMemory()
      console.log()
    })
  }

  /**
   * Test performance degradation with increasing problem size
   */
  testScalability() {
    console.log('📈 Testing Scalability...\n')
    
    const scalabilityTests = [
      { n: 8, k: 4 },
      { n: 10, k: 5 },
      { n: 12, k: 6 },
      { n: 14, k: 7 },
      { n: 16, k: 8 },
    ]

    scalabilityTests.forEach(({ n, k }) => {
      console.log(`Testing scalability: ${n} choose ${k}`)
      
      try {
        const result = benchmark(disCons, [n, k], 10)
        const combinations = result.result
        const avgTime = parseFloat(result.timings.mean)
        
        // Calculate theoretical combinations using binomial coefficient
        const theoretical = this.binomialCoefficient(n, k) + (k !== n ? 1 : 0)
        
        console.log(`  Combinations: ${combinations} (theoretical: ${theoretical})`)
        console.log(`  Average time: ${result.timings.mean}ms`)
        console.log(`  Memory usage: ${result.memory.avgHeapUsed}`)
        
        // Check for exponential growth warning
        if (avgTime > 100) {
          console.log(`  ⚠️  WARNING: High execution time detected!`)
        }
        
        if (combinations !== theoretical) {
          console.log(`  ⚠️  WARNING: Result count doesn't match theoretical value!`)
        }
        
        this.results.push({
          n, k,
          description: `Scalability test: ${n} choose ${k}`,
          success: true,
          combinations,
          theoretical,
          avgTimeMs: avgTime
        })
        
      } catch (error) {
        console.log(`  ❌ Failed: ${error.message}`)
        this.failures.push({ n, k, error: error.message })
      }
      
      this.monitorMemory()
      console.log()
    })
  }

  /**
   * Calculate binomial coefficient C(n,k)
   */
  binomialCoefficient(n, k) {
    if (k > n) return 0
    if (k === 0 || k === n) return 1
    
    k = Math.min(k, n - k) // Take advantage of symmetry
    
    let result = 1
    for (let i = 0; i < k; i++) {
      result *= (n - i)
      result /= (i + 1)
    }
    
    return Math.round(result)
  }

  /**
   * Test memory usage under different conditions
   */
  testMemoryUsage() {
    console.log('🧠 Testing Memory Usage...\n')
    
    const memoryTests = [
      { n: 10, k: 5, description: 'High combination count' },
      { n: 15, k: 3, description: 'Very high combination count' },
      { n: 12, k: 6, description: 'Maximum combinations' },
    ]

    memoryTests.forEach(({ n, k, description }) => {
      console.log(`Memory test: ${description} (${n} choose ${k})`)
      
      // Force garbage collection if available
      if (global.gc) {
        global.gc()
      }
      
      const memBefore = process.memoryUsage()
      
      try {
        const start = Date.now()
        const result = disCons(n, k)
        const end = Date.now()
        
        const memAfter = process.memoryUsage()
        const memDiff = {
          heapUsed: (memAfter.heapUsed - memBefore.heapUsed) / 1024 / 1024,
          heapTotal: (memAfter.heapTotal - memBefore.heapTotal) / 1024 / 1024,
          external: (memAfter.external - memBefore.external) / 1024 / 1024
        }
        
        console.log(`  Combinations: ${result.length}`)
        console.log(`  Time: ${end - start}ms`)
        console.log(`  Memory delta - Heap: ${memDiff.heapUsed.toFixed(2)}MB, Total: ${memDiff.heapTotal.toFixed(2)}MB`)
        
        // Estimate memory per combination
        const memPerCombo = (memDiff.heapUsed * 1024 * 1024) / result.length
        console.log(`  Memory per combination: ${memPerCombo.toFixed(0)} bytes`)
        
        if (memDiff.heapUsed > 100) {
          console.log(`  ⚠️  WARNING: High memory usage detected!`)
        }
        
      } catch (error) {
        console.log(`  ❌ Failed: ${error.message}`)
        this.failures.push({ n, k, error: error.message })
      }
      
      this.monitorMemory()
      console.log()
    })
  }

  /**
   * Run all stress tests
   */
  async run() {
    console.log('🚀 Starting Stress Test Suite for disCons function')
    console.log('═'.repeat(60))
    console.log()
    
    const startTime = Date.now()
    
    this.testEdgeCases()
    this.testScalability()
    this.testMemoryUsage()
    
    const endTime = Date.now()
    const totalTime = endTime - startTime
    
    // Summary report
    console.log('📊 Stress Test Summary')
    console.log('═'.repeat(60))
    console.log(`Total test time: ${totalTime}ms`)
    console.log(`Maximum memory used: ${(this.maxMemoryUsed / 1024 / 1024).toFixed(2)}MB`)
    console.log(`Tests passed: ${this.results.filter(r => r.success).length}`)
    console.log(`Tests failed: ${this.failures.length}`)
    
    if (this.failures.length > 0) {
      console.log('\n❌ Failures:')
      this.failures.forEach(failure => {
        console.log(`  - ${failure.description || `${failure.n} choose ${failure.k}`}: ${failure.error}`)
      })
    }
    
    console.log('\n🎯 Recommendations:')
    const highTimeTests = this.results.filter(r => r.avgTimeMs && r.avgTimeMs > 50)
    if (highTimeTests.length > 0) {
      console.log('  - Consider optimization for large input sizes')
      console.log('  - Implement memoization for repeated calls')
    }
    
    if (this.maxMemoryUsed > 100 * 1024 * 1024) { // 100MB
      console.log('  - Consider streaming results for large datasets')
      console.log('  - Implement result pagination or chunking')
    }
    
    if (this.failures.length === 0) {
      console.log('  ✅ All tests passed! Function appears robust.')
    }
  }
}

// Run stress tests if this script is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const stressTest = new StressTest()
  await stressTest.run()
} 