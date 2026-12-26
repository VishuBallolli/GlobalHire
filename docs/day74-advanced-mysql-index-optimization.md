# Day 74 – Advanced MySQL Index Optimization and Query Performance Analysis

## Objective

Explore advanced MySQL index optimization techniques using a separate benchmark database. Analyze composite indexes, covering indexes, index selection, possible index redundancy, and storage overhead.

## Database Environment

- Server: `127.0.0.1:3307`
- Database: `globalhire_benchmark_day66`
- Table: `benchmark_jobs`
- Storage engine: InnoDB
- Exact records: 50,000

All experiments were conducted in the isolated benchmark database. The actual GlobalHire project database was not modified.

## 1. Existing Index Structure

The table contained these indexes:

| Index | Columns |
|---|---|
| PRIMARY | id |
| idx_benchmark_country | country |
| idx_benchmark_company | company |
| idx_country_company | country, company |
| idx_country_salary | country, salary |

The composite indexes contain two columns, and their column order matters.

## 2. Leftmost-Prefix Principle

The composite index `idx_country_salary(country, salary)` can support queries filtering by the leftmost column, `country`.

Normal optimizer query:

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE country = 'India';
```

Observed:
- Selected index: `idx_benchmark_country`
- Estimated rows: 17,998
- Access type: ref

Forced composite-index query:

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs FORCE INDEX (idx_country_salary)
WHERE country = 'India';
```

Observed:
- Selected index: `idx_country_salary`
- Estimated rows: 18,332
- Access type: ref

Actual matching records:

```sql
SELECT COUNT(*) AS matching_records
FROM benchmark_jobs
WHERE country = 'India';
```

Result: 10,000 records.

**Learning:** A composite index can support searches on its leftmost column. However, optimizer eligibility does not guarantee that MySQL will select that index.

## 3. Normal and Forced Index Benchmark

Normal query:

```sql
SELECT *
FROM benchmark_jobs
WHERE country = 'India';
```

Five recorded runs:

| Run | Time |
|---|---:|
| 1 | 23.0 ms |
| 2 | 1.8 ms |
| 3 | 2.2 ms |
| 4 | 1.7 ms |
| 5 | 2.9 ms |
| Average | 6.32 ms |

Forced composite-index query:

```sql
SELECT *
FROM benchmark_jobs FORCE INDEX (idx_country_salary)
WHERE country = 'India';
```

| Run | Time |
|---|---:|
| 1 | 259.1 ms |
| 2 | 1.5 ms |
| 3 | 1.1 ms |
| 4 | 1.7 ms |
| 5 | 1.6 ms |
| Average | 53.00 ms |

All runs returned 10,000 records.

The first forced-index run was unusually slow and substantially increased its average. Considering only runs 2–5, the normal query averaged 2.15 ms and the forced query averaged 1.475 ms.

These measurements are exploratory phpMyAdmin timings. Cache state, buffer-pool warming, server activity, and measurement overhead can influence the results. They do not establish that forcing the composite index is generally faster.

`FORCE INDEX` was used for learning and comparison, not as a production recommendation.

## 4. Covering Index Analysis

A covering index contains all columns needed by a query, allowing the database to retrieve the required values from the index without fetching full table rows.

Query:

```sql
EXPLAIN
SELECT country, salary
FROM benchmark_jobs FORCE INDEX (idx_country_salary)
WHERE country = 'India';
```

Observed:
- Selected index: `idx_country_salary`
- Extra: `Using where; Using index`

The `Using index` indicator confirms covering-index access.

The actual query returned 10 rows with the expected country and salary values.

## 5. Non-Covering Index Comparison

Query:

```sql
EXPLAIN
SELECT country, salary, company
FROM benchmark_jobs FORCE INDEX (idx_country_salary)
WHERE country = 'India';
```

Observed:
- Selected index: `idx_country_salary`
- Extra: `Using index condition`

The index contains `country` and `salary`, but not `company`. Therefore, it cannot cover the complete query.

**Learning:** Selecting additional columns not included in an index can require retrieving table rows. Covering indexes may reduce these lookups, but adding columns to indexes also increases storage and write overhead.

## 6. Potential Index Redundancy

Normal optimizer query:

```sql
EXPLAIN
SELECT country
FROM benchmark_jobs
WHERE country = 'India';
```

Observed:
- Selected index: `idx_benchmark_country`
- Estimated rows: 17,998
- Extra: `Using where; Using index`

Forced composite-index query:

```sql
EXPLAIN
SELECT country
FROM benchmark_jobs FORCE INDEX (idx_country_salary)
WHERE country = 'India';
```

Observed:
- Selected index: `idx_country_salary`
- Estimated rows: 18,332
- Extra: `Using where; Using index`

Both indexes can cover this country-only query.

This demonstrates potential overlap between the standalone country index and the composite index. However, one query plan is insufficient evidence to delete an index. Other application queries, index size, write workload, and measured performance must be considered.

No indexes were deleted.

## 7. Table Storage Analysis

Used:

```sql
SHOW TABLE STATUS LIKE 'benchmark_jobs';
```

Observed approximate InnoDB statistics:

| Metric | Value |
|---|---:|
| Estimated rows | 50,096 |
| Data length | 3,686,400 bytes |
| Index length | 6,356,992 bytes |
| Data free | 2,097,152 bytes |

Approximate sizes:

- Data: 3.52 MiB
- Indexes: 6.06 MiB
- Free space: 2.00 MiB

The reported index storage was larger than the data storage.

These are approximate InnoDB storage statistics, not measurements of each individual index. `Data_free` should not be interpreted as the size of a particular index.

## 8. Estimated Versus Exact Row Counts

`SHOW TABLE STATUS` estimated 50,096 rows.

Exact query:

```sql
SELECT COUNT(*) AS exact_total_records
FROM benchmark_jobs;
```

Result: 50,000.

The InnoDB row estimate differed from the exact count by 96 rows.

InnoDB table statistics are approximate and are used by the optimizer for planning. They should not be treated as exact returned-row counts.

## 9. Final Database Verification

```sql
SELECT
    DATABASE() AS database_name,
    COUNT(*) AS total_records
FROM benchmark_jobs;
```

Verified result:

- Database: `globalhire_benchmark_day66`
- Table: `benchmark_jobs`
- Exact records: 50,000

All Day 74 investigations were performed in the separate benchmark database. No production database rows or indexes were modified.

## Key Learnings

1. Understand the leftmost-prefix principle for composite indexes.
2. Compare optimizer-selected indexes with experimentally forced indexes.
3. Identify covering-index access using `Using index`.
4. Distinguish covering and non-covering queries.
5. Recognize possible redundancy between standalone and composite indexes.
6. Understand the storage overhead of indexes.
7. Distinguish estimated InnoDB rows from exact row counts.
8. Interpret benchmark timings cautiously and avoid unsupported performance claims.

## Next Milestone

Day 75 – Continue advanced MySQL query optimization and practical database performance analysis.