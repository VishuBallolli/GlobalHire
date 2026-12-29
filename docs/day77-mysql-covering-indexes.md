# Day 77 – MySQL Query Optimization: Covering Indexes

**Date:** 29 December 2026  
**Project:** GlobalHire  
**Database:** `globalhire_benchmark_day66`  
**Environment:** MariaDB 10.4.32 (XAMPP)

## 1. Learning Objectives

Today's practical session focused on understanding:

- What a covering index is.
- How to identify covering-index access using `EXPLAIN`.
- The difference between `Using index` and `Using index condition`.
- How MariaDB's optimizer chooses indexes.
- How to use `FORCE INDEX` for controlled experiments.
- How to interpret query execution times responsibly.

## 2. Database Setup

The experiment used the existing `benchmark_jobs` table.

| Property | Value |
|---|---|
| Database | `globalhire_benchmark_day66` |
| Table | `benchmark_jobs` |
| Total records | 50,000 |
| Country tested | India |
| Matching records | 10,000 |
| Database engine | MariaDB 10.4.32 |

Existing indexes included:

- `idx_benchmark_country`
- `idx_country_company`
- Other composite indexes from previous experiments.

No existing indexes or database records were modified.

## 3. Understanding Covering Indexes

A covering index is an index that contains all the columns required by a query.

When a query can retrieve the required data directly from the index, MariaDB may avoid an additional lookup of the full table row.

In `EXPLAIN`, the Extra column can show:

`Using index`

This indicates covering-index access.

## 4. Experiment 1 – Selecting Only the Country Column

```sql
EXPLAIN
SELECT country
FROM benchmark_jobs
WHERE country = 'India';
```

**Observed result:**

- Access type: `ref`
- Selected index: `idx_benchmark_country`
- Estimated rows: 17,998
- Extra: `Using where; Using index`

**Observation:**

The query requires only the country column. The selected index contains the required data, so MariaDB can use the index to satisfy the query.

This is a covering-index access example.

## 5. Experiment 2 – Selecting All Columns

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE country = 'India';
```

**Observed result:**

- Access type: `ref`
- Selected index: `idx_benchmark_country`
- Estimated rows: 17,998
- Extra: `Using index condition`

**Observation:**

The index helps locate matching records, but the query requests every column. The database must retrieve the complete rows.

Important distinction:

`Using index condition` refers to Index Condition Pushdown (ICP). It does not mean the query is using a covering index.

## 6. Experiment 3 – Selecting Country and Company

```sql
EXPLAIN
SELECT country, company
FROM benchmark_jobs
WHERE country = 'India';
```

**Observed result:**

- Access type: `ref`
- Selected index: `idx_benchmark_country`
- Estimated rows: 17,998
- Extra: `Using index condition`

**Observation:**

The table also has a composite index named `idx_country_company`, which contains both requested columns.

However, MariaDB selected `idx_benchmark_country`.

This demonstrates that having an available covering index does not guarantee that the optimizer will choose it.

The optimizer estimates the cost of available execution plans and selects one based on its calculations.

## 7. Experiment 4 – Testing the Composite Index

For a controlled experiment, the composite index was explicitly selected.

```sql
EXPLAIN
SELECT country, company
FROM benchmark_jobs
FORCE INDEX (idx_country_company)
WHERE country = 'India';
```

**Observed result:**

- Access type: `ref`
- Selected index: `idx_country_company`
- Estimated rows: 18,962
- Extra: `Using where; Using index`

**Observation:**

The composite index contains both requested columns.

The `Using index` result confirms covering-index access for this query.

`FORCE INDEX` was used only to demonstrate the behavior. It should not automatically be used in production because the optimizer may choose a better plan under different conditions.

## 8. Query Execution Time Experiments

### Experiment A – Composite covering-index query

```sql
SELECT country, company
FROM benchmark_jobs FORCE INDEX (idx_country_company)
WHERE country = 'India';
```

Observed execution time: **0.0019 seconds**

Returned records: 10,000.

### Experiment B – Selecting all columns

```sql
SELECT *
FROM benchmark_jobs
WHERE country = 'India';
```

Observed execution time: **0.0145 seconds**

Returned records: 10,000.

These queries return different amounts of data, so this single comparison is not a controlled benchmark of index performance.

### Experiment C – Optimizer-selected query

```sql
SELECT country, company
FROM benchmark_jobs
WHERE country = 'India';
```

Observed execution time: **0.0014 seconds**

Returned records: 10,000.

The optimizer selected `idx_benchmark_country`, with `Using index condition` in the EXPLAIN output.

## 9. Repeated Execution Measurements

The optimizer-selected query was executed five times.

| Run | Execution time |
|---|---:|
| 1 | 0.0014 sec |
| 2 | 0.0023 sec |
| 3 | 0.0008 sec |
| 4 | 0.0010 sec |
| 5 | 0.0004 sec |

**Average execution time:**

0.00118 seconds.

**Median execution time:**

0.0010 seconds.

Each execution returned 10,000 records.

These measurements were collected through phpMyAdmin. They are useful for learning, but are not controlled production-grade benchmarks. Execution time can vary because of caching, server load, and other environmental factors.

## 10. Important Concepts Learned

### Covering Index

An index that contains all the columns required by a query.

### Using index

Indicates that the query can obtain the required columns directly from the index.

### Using index condition

Indicates Index Condition Pushdown. It is different from covering-index access.

### Optimizer Index Selection

The optimizer evaluates available indexes and estimates their execution costs. It does not always select the index that appears most obviously suitable.

### FORCE INDEX

A query hint that restricts the optimizer's index choice for an experiment. It should be used carefully.

## 11. Key Findings

1. A covering index can avoid separate table-row lookups.
2. Selecting fewer required columns can make covering-index access possible.
3. `SELECT *` often requires full-row retrieval.
4. `Using index` and `Using index condition` have different meanings.
5. A composite index can cover a query even when the optimizer does not select it automatically.
6. `EXPLAIN` helps understand the optimizer's execution plan.
7. Repeated measurements provide more useful observations than relying on a single execution time.
8. Query timings should be compared carefully when result sizes and selected columns differ.

## 12. Conclusion

Day 77 strengthened my practical understanding of MySQL covering indexes and query optimization.

I used `EXPLAIN` to compare different query plans, examined the difference between covering-index access and Index Condition Pushdown, tested a composite index with `FORCE INDEX`, and collected repeated execution timings.

The session demonstrated why understanding the execution plan is important before making database optimization decisions.

**Day 77 practical experiments completed.**

**Next focus:** Continue advanced MySQL query optimization and performance analysis.