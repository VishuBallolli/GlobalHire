# Day 73 – Practical Database Performance Analysis: Query Optimization Decisions

## Objective

Analyze how a composite index can improve a database query that filters records by country, sorts by salary, and limits the returned results.

The experiment was performed using a separate benchmark database to avoid modifying the actual GlobalHire project database.

## Benchmark Environment

- Database: `globalhire_benchmark_day66`
- Table: `benchmark_jobs`
- Database server: MariaDB 10.4.32
- Total records: 50,000
- Filter condition: `country = 'India'`
- Sorting: `salary DESC`
- Result limit: 20 records

## Original Query

```sql
SELECT *
FROM benchmark_jobs
WHERE country = 'India'
ORDER BY salary DESC
LIMIT 20;
```

### Original Execution Plan

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE country = 'India'
ORDER BY salary DESC
LIMIT 20;
```

Observed execution plan:

- Access type: `ref`
- Selected index: `idx_benchmark_country`
- Estimated rows: 17,998
- Extra: `Using index condition; Using where; Using filesort`

The original index helped filter records by country, but MySQL reported an additional sorting operation.

## Composite Index Creation

Created a composite index on country and salary:

```sql
CREATE INDEX idx_country_salary
ON benchmark_jobs (country, salary);
```

The index was created only in the separate benchmark database.

### Index Structure

- First column: `country`
- Second column: `salary`
- Index type: BTREE

The column order supports filtering by country and retrieving matching records in salary order.

## Optimized Execution Plan

Executed the same query after creating the composite index.

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE country = 'India'
ORDER BY salary DESC
LIMIT 20;
```

Observed execution plan:

- Access type: `ref`
- Selected index: `idx_country_salary`
- Estimated rows: 17,998
- Extra: `Using where`
- `Using filesort` was no longer reported.

This demonstrates that the composite index can support both the country filter and salary ordering.

## Controlled Execution Plan Comparison

Used `IGNORE INDEX` to compare the original index strategy without removing the new index.

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs IGNORE INDEX (idx_country_salary)
WHERE country = 'India'
ORDER BY salary DESC
LIMIT 20;
```

Observed:

- Selected index: `idx_benchmark_country`
- Estimated rows: 17,998
- Extra: `Using index condition; Using where; Using filesort`

The comparison confirmed that the optimizer selected different execution plans depending on whether the composite index was available to the query.

## Benchmark Measurements

Both strategies returned 20 records sorted by descending salary.

### Original Index Strategy

The new composite index was ignored for this query.

| Run | Execution time |
|---|---:|
| 1 | 0.9555 sec |
| 2 | 0.0353 sec |
| 3 | 0.0317 sec |
| 4 | 0.0381 sec |
| 5 | 0.0475 sec |
| Average | 0.22162 sec |

### Composite Index Strategy

The optimizer selected `idx_country_salary`.

| Run | Execution time |
|---|---:|
| 1 | 0.0012 sec |
| 2 | 0.0006 sec |
| 3 | 0.0007 sec |
| 4 | 0.0012 sec |
| 5 | 0.0004 sec |
| Average | 0.00082 sec |

The first optimized execution, measured separately, took 0.1720 seconds.

### Benchmark Interpretation

The recorded averages were:

- Original strategy: approximately 221.62 ms.
- Composite index strategy: approximately 0.82 ms.

These measurements are observations from phpMyAdmin, not production-grade benchmarks.

The first original execution was considerably slower than its subsequent executions. Cache effects, buffer-pool state, server activity, and measurement overhead may have influenced the results.

The measurements were not collected under fully controlled, identical cache conditions. Therefore, the averages should not be interpreted as a reliable percentage speedup or proof of a guaranteed performance improvement.

## Final Index Verification

Executed:

```sql
SHOW INDEX FROM benchmark_jobs;
```

Verified that all indexes were present:

| Index | Columns |
|---|---|
| PRIMARY | id |
| idx_benchmark_country | country |
| idx_benchmark_company | company |
| idx_country_company | country, company |
| idx_country_salary | country, salary |

No original indexes were removed.

## Key Learnings

- Composite indexes can support multiple query operations.
- Column order matters when designing composite indexes.
- An index can support filtering and sorting in the same query.
- `EXPLAIN` helps identify the index selected by the optimizer.
- `Using filesort` indicates an additional sorting operation in the execution plan.
- `IGNORE INDEX` is useful for controlled query-plan experiments.
- Execution-time measurements should account for caching and measurement variability.
- Indexes should be selected based on actual query patterns and workload, not only isolated benchmark results.

## Experiment Safety

- All experiments were performed in `globalhire_benchmark_day66`.
- The actual GlobalHire project database was not modified.
- No benchmark records were deleted or updated.
- Existing indexes were preserved.
- The new composite index was retained for future benchmark experiments.

## Day 73 Status

Completed practical analysis of filtering and sorting queries, composite-index design, execution-plan comparison, benchmark measurements, and index verification.

**Next milestone:** Continue practical database performance analysis and query optimization.