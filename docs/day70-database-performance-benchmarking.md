# Day 70 - Practical Database Performance Benchmarking

## Objective

Measure database query execution time using a consistent dataset and repeated executions.

## Benchmark Environment

- Database: globalhire_benchmark_day66
- Database server: MariaDB (XAMPP)
- Host: 127.0.0.1
- Port: 3307
- Table: benchmark_jobs
- Total records: 50,000
- Matching records: 10,000

## Baseline Measurements

| Run | Execution Time |
|---|---:|
| 1 | 17.5 ms |
| 2 | 1.2 ms |
| 3 | 2.2 ms |
| 4 | 1.5 ms |

**Average:** 5.6 ms

**Minimum:** 1.2 ms

**Maximum:** 17.5 ms

## Observations

1. First execution was slower than subsequent executions.
2. Database or operating-system caching may have contributed to faster repeated executions.
3. Query execution times can fluctuate.
4. All four executions returned 10,000 matching records.

## Key Learnings

- Repeated measurements help identify timing variations.
- Cache effects should be considered when interpreting results.
- Keep the dataset and query conditions consistent during comparisons.
- An average is useful but does not describe all performance variations.

## Benchmark Status

Baseline measurements completed.
Further benchmarking and comparison with alternative query strategies will follow.
