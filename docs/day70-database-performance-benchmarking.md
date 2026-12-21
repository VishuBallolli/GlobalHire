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

## Reduced-Column Query Benchmark

Query: `SELECT country, company FROM benchmark_jobs WHERE country = 'India';`

Number of matching records: 10,000

- Run 1: 2.8 ms
- Run 2: 1.3 ms
- Run 3: 1.1 ms
- Run 4: 1.2 ms

**Average:** 1.6 ms

## Forced Composite Index Benchmark

Query: `SELECT country, company FROM benchmark_jobs FORCE INDEX (idx_country_company) WHERE country = 'India';`

Number of matching records: 10,000

- Run 1: 1.0 ms
- Run 2: 0.8 ms
- Run 3: 0.9 ms
- Run 4: 1.1 ms

**Average:** 0.95 ms

## Execution Plan Findings

- The normal execution plan selected `idx_benchmark_country` and reported `Using index condition`.
- The forced execution plan selected `idx_country_company` and reported `Using where; Using index`.
- `Using index` indicates covering-index access.
- The optimizer estimated 17,998 rows for the normal plan and 18,962 rows for the forced composite-index plan. These are estimates, not actual returned-row counts.
- All benchmark queries returned 10,000 records.
- Benchmark timings may be affected by caching and measurement variability.
- `FORCE INDEX` was used for experimentation, not as a production recommendation.

## Benchmark Comparison

| Query | Average execution time |
|---|---:|
| Original query (5 columns) | 5.6 ms |
| Reduced-column query (optimizer-selected index) | 1.6 ms |
| Reduced-column query (forced composite index) | 0.95 ms |

These measurements are indicative results from four phpMyAdmin runs per query, not a definitive production benchmark.

## Final Day 70 Learning

- Measure database performance instead of assuming a query is faster.
- Select only the columns required by the application.
- Understand how covering indexes work.
- Use EXPLAIN to inspect query execution plans.
- Compare execution plans and measured timings together.
