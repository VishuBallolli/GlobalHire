# Day 75 – Advanced MySQL Query Optimization and Performance Analysis

## Overview

Today's session focused on practical MySQL query optimization using composite indexes, covering indexes, execution plans, and storage analysis.

All experiments were performed in the isolated benchmark database:

- **Database:** `globalhire_benchmark_day66`
- **Table:** `benchmark_jobs`
- **Records:** Approximately 50,000
- **Database server:** `127.0.0.1:3307`
- **Storage engine:** InnoDB

The experiments used SELECT queries, EXPLAIN, and index inspection. One additional experimental index was created. No table records were modified or deleted.

## 1. Composite Index for Filtering and Sorting

Tested:

```sql
EXPLAIN
SELECT id, country, salary
FROM benchmark_jobs
WHERE country = 'India'
ORDER BY salary DESC
LIMIT 10;
```

MySQL selected `idx_country_salary`.

Important observations:

- Access type: `ref`
- Estimated rows: approximately 17,998
- No `Using filesort`
- The composite index supports country filtering and salary ordering.

The same index also supported ascending salary ordering by scanning the index in the opposite direction.

## 2. Comparing Standalone and Composite Indexes

Forced the standalone country index:

```sql
EXPLAIN
SELECT id, country, salary
FROM benchmark_jobs FORCE INDEX (idx_benchmark_country)
WHERE country = 'India'
ORDER BY salary DESC
LIMIT 10;
```

Observed:

- MySQL used `idx_benchmark_country`.
- Extra included `Using filesort`.
- The result contained the same top 10 salaries.

The composite `(country, salary)` index was better suited to the filtering and ordering requirements of this query.

## 3. Range Filtering with Composite Indexes

Tested:

```sql
EXPLAIN
SELECT id, country, salary
FROM benchmark_jobs
WHERE country = 'India'
  AND salary BETWEEN 50000 AND 80000
ORDER BY salary DESC
LIMIT 10;
```

Observed:

- Access type: `range`
- Selected index: `idx_country_salary`
- Estimated rows: approximately 2,497
- No `Using filesort`

This demonstrated how a composite index can support equality filtering on its first column, range filtering on its second column, and ordering by that second column.

## 4. Covering Indexes

A covering query requests only columns available from an index.

Example:

```sql
SELECT country, salary
FROM benchmark_jobs
WHERE country = 'India'
  AND salary BETWEEN 50000 AND 80000
ORDER BY salary DESC
LIMIT 10;
```

The execution plan included:

`Using index`

This indicated that MySQL could satisfy the query using index data without needing additional table-row lookups for the requested columns.

## 5. InnoDB Primary-Key Inclusion

InnoDB secondary indexes contain the primary-key value.

The following query still used the existing `(country, salary)` index as a covering index:

```sql
SELECT id, country, salary
FROM benchmark_jobs
WHERE country = 'India'
  AND salary BETWEEN 50000 AND 80000
ORDER BY salary DESC
LIMIT 10;
```

The primary key `id` was available through the secondary index.

Conceptually, the secondary index contains:

`country → salary → id`

## 6. Non-Covering Index Analysis

Added `company` to the selected columns:

```sql
EXPLAIN
SELECT id, country, salary, company
FROM benchmark_jobs
WHERE country = 'India'
  AND salary BETWEEN 50000 AND 80000
ORDER BY salary DESC
LIMIT 10;
```

The plan no longer included `Using index`.

The existing `(country, salary)` index did not contain `company`, so MySQL needed to retrieve that column from table rows.

## 7. Experimental Covering Index

Created one additional index in the isolated benchmark database:

```sql
CREATE INDEX idx_country_salary_company
ON benchmark_jobs (country, salary, company);
```

Verified the index using:

```sql
SHOW INDEX FROM benchmark_jobs;
```

The new index contains:

1. `country`
2. `salary`
3. `company`

Together with InnoDB's primary-key inclusion, it can cover the query selecting `id`, `country`, `salary`, and `company`.

The optimizer selected this index automatically for the tested query.

The execution plan included:

- Access type: `range`
- Key: `idx_country_salary_company`
- Extra: `Using where; Using index`
- No `Using filesort`

## 8. Query Timing Comparison

Performed five executions for each index strategy.

| Run | Existing index | Covering index |
|---|---:|---:|
| 1 | 1.2 ms | 1.2 ms |
| 2 | 0.8 ms | 0.6 ms |
| 3 | 1.0 ms | 1.0 ms |
| 4 | 0.6 ms | 0.7 ms |
| 5 | 1.0 ms | 0.8 ms |
| **Median** | **1.0 ms** | **0.8 ms** |

The covering index had a slightly lower observed median in this small sample.

However, the difference was only 0.2 milliseconds. Cache effects, phpMyAdmin overhead, and measurement variability make this insufficient evidence of a reliable performance improvement.

Both strategies returned the same 10 records.

## 9. Index Storage Analysis

Before creating the experimental index:

| Metric | Value |
|---|---:|
| Data size | 3.52 MB |
| Index size | 6.06 MB |
| Index-to-data ratio | 172.44% |

After creating the experimental index:

| Metric | Value |
|---|---:|
| Data size | 3.52 MB |
| Index size | 8.58 MB |
| Index-to-data ratio | 244.00% |

The reported index allocation increased by approximately 2.52 MB.

These values are table-level storage estimates, not an exact measurement of the new index's individual physical size.

The experiment demonstrates that additional indexes have storage costs even when they improve query coverage.

## 10. Engineering Observations

Key lessons:

- Composite indexes can support filtering and ordering together.
- Column order matters in composite indexes.
- MySQL can scan an index in forward or reverse order.
- Range conditions can benefit from a suitable composite index.
- Covering indexes can avoid additional table-row lookups.
- InnoDB secondary indexes include primary-key values.
- `Using filesort` indicates an additional sorting operation.
- `Using index` indicates index-only access for the query.
- More indexes increase storage requirements and add write-maintenance overhead.
- Small benchmark timing differences should not be treated as proof of a meaningful production improvement.

## 11. Final Index Decision

The experimental index:

`idx_country_salary_company`

was retained in the isolated benchmark database.

It was not removed because the cleanup decision was postponed.

The existing indexes were left untouched.

The experiment showed a covering execution plan, but the small timing difference did not establish a sufficiently meaningful performance improvement to justify the additional storage automatically.

## Conclusion

Day 75 strengthened practical understanding of advanced MySQL query optimization, composite indexes, covering indexes, InnoDB index structure, EXPLAIN analysis, and storage-performance trade-offs.

The main lesson is that successful database optimization is not simply about adding indexes. It requires evaluating query plans, measured performance, storage overhead, and the application's actual workload.

**Next milestone:** Day 76 – Continue practical database performance engineering.