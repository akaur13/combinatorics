# Performance Testing Suite for dis-cons.js

This directory contains a comprehensive performance testing suite for the `disCons` combinatorics function. The function generates all possible combinations of `m` winners from `n` players for EMC (Each-Way Multiple Choice) betting scenarios.

## 📁 Files Overview

- **`dis-cons.js`** - Main function with basic performance tests
- **`benchmark.js`** - Comprehensive benchmarking suite with statistical analysis
- **`stress-test.js`** - Stress testing for edge cases and scalability
- **`package.json`** - Node.js configuration for ES modules
- **`README.md`** - This documentation

## 🚀 Quick Start

```bash
# Navigate to the directory
cd src/dis_cons

# Run basic performance test
npm run test

# Run comprehensive benchmark (custom approach)
npm run benchmark

# Run with garbage collection for accurate memory measurements
npm run benchmark-gc

# Run industry-standard Benchmark.js tests
npm run benchmark-js

# Compare both benchmarking approaches
npm run benchmark-compare

# Run stress tests
npm run stress-test
```

## 🧪 Testing Approaches

### 1. Simple Performance Testing

The `dis-cons.js` file includes basic timing tests using `console.time()`:

```javascript
console.time('disCons(8, 3)')
const result = disCons(8, 3)
console.timeEnd('disCons(8, 3)')
```

**Pros:** Quick and easy
**Cons:** Low precision, no statistical analysis

### 2. Custom High-Precision Benchmarking

The `benchmark.js` provides detailed performance analysis:

```bash
npm run benchmark
```

**Features:**
- High-precision timing using `process.hrtime.bigint()`
- Statistical analysis (mean, median, std dev, percentiles)
- Memory usage tracking
- Multiple iterations with warm-up
- Complexity analysis

**Sample Output:**
```
📊 Testing: Medium case: 6 choose 3
   Parameters: n=6, k=3, iterations=1000
   ✅ Results: 21 combinations
   ⏱️  Timing: avg=0.156ms, median=0.142ms
   📈 Range: 0.089ms - 2.341ms (±0.087ms)
   🧠 Memory: avg=0.01 MB, max=0.02 MB
   📊 P95=0.234ms, P99=0.445ms
```

### 3. Industry-Standard Benchmark.js Testing

The `benchmarkjs.js` uses the industry-standard Benchmark.js library:

```bash
npm run benchmark-js
```

**Features:**
- Adaptive statistical sampling for reliable results
- Cross-platform timing accuracy
- Operations per second (ops/sec) as primary metric
- Relative margin of error (RME) for confidence intervals
- Automatic JIT optimization handling
- Industry-standard reporting format

**Sample Output:**
```
✅ Medium: 6 choose 3
   Combinations: 21
   Operations/sec: 45,231 ±1.23%
   Mean time: 0.022ms
   Samples: 92
   Deviation: 0.003ms
```

### 4. Methodology Comparison

The `benchmark-comparison.js` runs both approaches and compares results:

```bash
npm run benchmark-compare
```

**Features:**
- Side-by-side comparison of both benchmarking methodologies
- Statistical analysis of differences between approaches
- Methodology strengths and weaknesses analysis
- Recommendations for when to use each approach

### 5. Stress Testing

The `stress-test.js` performs comprehensive testing:

```bash
npm run stress-test
```

**Test Categories:**
- **Edge Cases**: Minimal inputs, invalid inputs, boundary conditions
- **Scalability**: Performance degradation with increasing problem size
- **Memory Usage**: Memory consumption patterns and potential leaks

## 🔄 Which Benchmarking Approach to Use?

### Custom High-Precision Benchmarking (recommended for development)
**Use when:**
- Detailed performance debugging and analysis
- Need memory usage tracking
- Want consistent, repeatable results
- Developing performance-critical code
- Need specific statistical measures (P95, P99, etc.)

**Advantages:**
- Nanosecond precision timing
- Comprehensive statistical analysis
- Memory usage monitoring
- Deterministic iteration counts
- Detailed performance insights

### Benchmark.js (recommended for production validation)
**Use when:**
- Industry-standard performance comparisons
- Cross-platform compatibility is important
- Need adaptive statistical sampling
- Publishing benchmark results publicly
- Comparing with other JavaScript libraries

**Advantages:**
- Widely recognized industry standard
- Automatic statistical significance detection
- Cross-platform timing accuracy
- Operations per second metric
- Relative margin of error calculations

### Methodology Comparison
**Use when:**
- Validating benchmark results across methodologies
- Understanding performance measurement differences
- Academic or research purposes
- Comprehensive performance analysis

## 📊 Benchmark Metrics Explained

### Timing Metrics
- **Mean**: Average execution time across all iterations
- **Median**: Middle value when times are sorted (less affected by outliers)
- **Min/Max**: Fastest and slowest execution times
- **Std Dev**: Measure of timing consistency (lower is better)
- **P95/P99**: 95th and 99th percentile times (useful for SLA planning)

### Memory Metrics
- **Avg Heap Used**: Average memory allocated during execution
- **Max Heap Used**: Peak memory usage
- **Memory per Combination**: Estimated memory cost per result item

## 🔬 Advanced Performance Analysis

### 1. CPU Profiling

Generate detailed CPU profiles:

```bash
npm run profile
npm run profile-analyze
```

This creates V8 profiler logs and analyzes them to identify performance bottlenecks.

### 2. Memory Profiling

Run benchmarks with garbage collection enabled for accurate memory measurements:

```bash
npm run benchmark-gc
```

### 3. Custom Benchmarks

Import functions for custom testing:

```javascript
import { benchmark, profilePerformance } from './benchmark.js'

// Custom benchmark
const result = benchmark(disCons, [10, 4], 100)
console.log(result)

// Time-based profiling
profilePerformance(8, 3, 5000) // Run for 5 seconds
```

## 📈 Performance Characteristics

### Time Complexity
- **Theoretical**: O(C(n,k) × n) where C(n,k) is the binomial coefficient
- **Space**: O(C(n,k) × n) for storing all combinations

### Typical Performance (on modern hardware)

| Case | Combinations | Avg Time | Memory |
|------|-------------|----------|--------|
| 5 choose 2 | 11 | ~0.1ms | <1MB |
| 8 choose 3 | 57 | ~0.3ms | <5MB |
| 10 choose 4 | 211 | ~1.2ms | ~10MB |
| 12 choose 6 | 925 | ~5.8ms | ~45MB |

### Performance Warnings

The benchmarks will warn you about:
- ⚠️ **High execution time** (>100ms) - Consider optimization
- ⚠️ **High memory usage** (>100MB) - Consider streaming/pagination
- ⚠️ **Result count mismatches** - Potential logic errors

## 🛠 Optimization Recommendations

Based on performance testing results, consider:

1. **Memoization** - Cache results for repeated calls with same parameters
2. **Streaming** - For large result sets, consider yielding results incrementally
3. **Worker Threads** - Offload computation for very large problems
4. **Result Pagination** - Break large result sets into chunks

## 🔍 Troubleshooting

### Common Issues

1. **"Cannot use import statement"**
   - Ensure you're using Node.js v14+ with ES modules support
   - Check that `package.json` has `"type": "module"`

2. **Memory warnings**
   - Use `--max-old-space-size=8192` to increase Node.js heap size
   - Run with `--expose-gc` flag for accurate memory measurements

3. **Inconsistent timing results**
   - Close other applications to reduce system noise
   - Run multiple benchmark sessions and compare results
   - Use longer iteration counts for more stable results

### Performance Debugging

```bash
# Run with detailed memory tracking
node --expose-gc --max-old-space-size=8192 benchmark.js

# Run with CPU profiling
node --prof --no-logfile-per-isolate benchmark.js

# Run with heap profiling
node --inspect-brk benchmark.js
# Then connect Chrome DevTools for heap snapshots
```

## 📚 Mathematical Background

The `disCons` function implements combinatorial generation for EMC betting:

- **C(n,k)** = n! / (k! × (n-k)!) - Standard binomial coefficient
- **+1 case** - Additional "all winners" scenario when k ≠ n
- **Backtracking algorithm** - Systematic generation of all valid combinations

### Growth Rates

| n | k | C(n,k) | Total Results |
|---|---|--------|---------------|
| 10 | 3 | 120 | 121 |
| 12 | 4 | 495 | 496 |
| 15 | 5 | 3003 | 3004 |
| 20 | 10 | 184,756 | 184,757 |

## 🎯 Best Practices

1. **Regular Performance Testing**
   - Run benchmarks after code changes
   - Track performance metrics over time
   - Set up automated performance regression testing

2. **Appropriate Test Sizes**
   - Start with small test cases during development
   - Use realistic production sizes for final testing
   - Test edge cases and boundary conditions

3. **Environment Consistency**
   - Run tests on similar hardware to production
   - Close unnecessary applications during testing
   - Use consistent Node.js versions

## 🤝 Contributing

When modifying the `disCons` function:

1. Run the full test suite: `npm run stress-test`
2. Compare benchmark results before/after changes
3. Update this README if adding new testing features
4. Ensure all edge cases still pass

---

*Last updated: $(date)* 