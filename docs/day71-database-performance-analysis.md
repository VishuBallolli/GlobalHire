
# Day 71 - Database Performance Analysis & Optimization

## Objective

Compare MySQL query execution plans and benchmark a normal query against a query using a forced composite index.

## Benchmark Environment

- Database: globalhire_benchmark_day66
- Table: benchmark_jobs
- Total records: 50,000
- Matching records: 500
- Composite index: idx_country_company (country, company)
- Database server: MariaDB on port 3307

## Query Conditions

Both queries used the same conditions:
- country = 'India'
- company = 'Company 35'

Both returned 500 records.

## Execution Time Comparison

| Measurement | Normal query | Forced composite index |
|---|---:|---:|
| Run 1 | 65.5 ms | 25.5 ms |
| Run 2 | 212.6 ms | 1.2 ms |
| Run 3 | 2.1 ms | 1.3 ms |
| Run 4 | 1.9 ms | 1.9 ms |
| Average | 70.525 ms | 7.475 ms |
| Minimum | 1.9 ms | 1.2 ms |
| Maximum | 212.6 ms | 25.5 ms |

## Average Execution Time Difference

The forced composite-index query had an approximately 89.4% lower average execution time in these four measurements.

This is an experimental observation, not proof that the forced index is consistently faster.

## Important Observations

- Both queries returned the same 500 records.
- The normal execution plan used index_merge.
- The forced execution plan used idx_country_company directly.
- EXPLAIN row estimates are estimates, not actual returned-row counts.
- Execution times varied considerably between runs.
- Caching, server activity, and phpMyAdmin measurement overhead may affect timings.
- Only four measurements were collected for each query.
- FORCE INDEX was used for experimentation, not as a production recommendation.

## Key Learnings

- EXPLAIN helps understand how MySQL chooses indexes.
- Composite indexes can support queries with multiple filter conditions.
- Query plans and actual execution timings provide different kinds of information.
- Repeated measurements and controlled experiments are important when comparing performance.

## Benchmark Limitations

These measurements are not a production-grade benchmark. More repetitions, controlled cache conditions, and alternating query execution order would be needed for a more reliable comparison.

## Status

Day 71 benchmark comparison documented. No production GlobalHire database indexes or records were modified.

