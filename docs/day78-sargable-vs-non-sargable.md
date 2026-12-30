# Day 78 – Advanced MySQL Query Optimization: SARGable vs Non-SARGable Queries

**Date:** December 30, 2026  
**Project:** GlobalHire  
**Database:** `globalhire_benchmark_day66`  
**Table:** `benchmark_jobs`  
**Environment:** MariaDB 10.4.32 using XAMPP

## 1. Objective

Understand how query structure affects index usage and how MariaDB's optimizer chooses between index access and full table scans.

Practical objectives:

- Understand SARGable and non-SARGable predicates.
- Inspect query execution plans using `EXPLAIN`.
- Understand index selectivity and optimizer decisions.
- Compare `SELECT *` with queries that retrieve fewer columns.
- Understand covering indexes and InnoDB secondary indexes.

## 2. SARGable vs Non-SARGable Queries

SARGable means Search ARGument Able. A SARGable predicate is structured so the database can efficiently use an index when appropriate.

### SARGable example

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE country = 'India';
```

Observed execution plan:

- Access type: `ref`
- Selected index: `idx_benchmark_country`
- Estimated rows: 17,998
- Extra: `Using index condition`

The country index was selected.

### Non-SARGable example

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE LOWER(country) = 'india';
```

Observed execution plan:

- Access type: `ALL`
- Selected index: `NULL`
- Estimated rows: 50,096
- Extra: `Using where`

Applying `LOWER()` to the indexed column prevented the normal index lookup in this experiment.

## 3. Collation Inspection

```sql
SHOW FULL COLUMNS
FROM benchmark_jobs
LIKE 'country';
```

Observed collation:

`utf8mb4_general_ci`

The `_ci` suffix indicates case-insensitive comparison.

Therefore, this simpler predicate was sufficient:

```sql
SELECT *
FROM benchmark_jobs
WHERE country = 'india';
```

EXPLAIN confirmed the use of `idx_benchmark_country`.

**Lesson:** Always inspect column collation before adding unnecessary functions such as `LOWER()`.

## 4. Arithmetic on Indexed Columns

### Non-SARGable version

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE salary + 1000 > 50000;
```

Observed:

- Access type: `ALL`
- Selected index: `NULL`
- Estimated rows: 50,096

### Rewritten version

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE salary > 49000;
```

Observed:

- Access type: `ALL`
- Possible index: `idx_benchmark_salary`
- Selected index: `NULL`
- Estimated rows: 50,096

The rewritten predicate is SARGable, but MariaDB still chose a full table scan.

This demonstrates that SARGable does not mean the optimizer must use an index.

## 5. Selectivity Analysis

Total estimated table rows: 50,096.

### Salary greater than 49,000

```sql
SELECT COUNT(*)
FROM benchmark_jobs
WHERE salary > 49000;
```

Observed matching rows: 42,022.

Selectivity:

`42,022 / 50,096 × 100 ≈ 83.88%`

### Salary greater than 99,000

```sql
SELECT COUNT(*)
FROM benchmark_jobs
WHERE salary > 99000;
```

Observed matching rows: 21,219.

Selectivity:

`21,219 / 50,096 × 100 ≈ 42.36%`

Even the second predicate matched a substantial portion of the table.

The optimizer initially chose a full table scan for `SELECT *`.

## 6. Covering Index Experiment

### Query A – Retrieve all columns

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE salary > 99000;
```

Observed execution plan:

- Access type: `ALL`
- Possible index: `idx_benchmark_salary`
- Selected index: `NULL`
- Estimated rows: 50,096
- Extra: `Using where`

Actual observed execution time: **0.1847 seconds**.

### Query B – Retrieve only salary

```sql
EXPLAIN
SELECT salary
FROM benchmark_jobs
WHERE salary > 99000;
```

Observed execution plan:

- Access type: `range`
- Selected index: `idx_benchmark_salary`
- Estimated rows: 25,048
- Extra: `Using where; Using index`

Actual observed execution time: **0.0007 seconds**.

The salary index contained all the information needed for Query B.

This is a covering index access.

## 7. Primary Key and Secondary Index Experiment

```sql
EXPLAIN
SELECT id, salary
FROM benchmark_jobs
WHERE salary > 99000;
```

Observed:

- Access type: `range`
- Selected index: `idx_benchmark_salary`
- Extra: `Using where; Using index`

Then inspected the primary key:

```sql
SHOW KEYS FROM benchmark_jobs
WHERE Key_name = 'PRIMARY';
```

Confirmed:

- Primary key column: `id`
- Index type: `BTREE`
- Cardinality: 50,096
- Non-unique: 0

In InnoDB, secondary index entries include the primary-key value.

Therefore, the salary secondary index can provide both `salary` and `id`, allowing the query to be covered without retrieving complete table rows.

## 8. Actual Timing Comparison

| Query | Observed time |
|---|---:|
| `SELECT salary ...` | 0.0007 sec |
| `SELECT * ...` | 0.1847 sec |

The individual measurements differ substantially.

However, these were single executions, not a controlled benchmark. Caching, warm-up, result retrieval, and server conditions can affect timings.

The execution plans provide stronger evidence of the different access strategies than these individual timings.

## 9. Key Technical Learnings

1. SARGable predicates make index access possible.
2. Functions and arithmetic on indexed columns can prevent ordinary index lookup.
3. Column collation can eliminate unnecessary case-conversion functions.
4. SARGability does not guarantee index selection.
5. Selectivity influences optimizer decisions.
6. `ALL` indicates a full table scan.
7. `range` indicates range-based index access.
8. `Using index` indicates that the query is covered by the selected index.
9. InnoDB secondary indexes contain primary-key values.
10. Selecting only required columns can enable covering-index access.

## 10. Conclusion

Day 78 demonstrated how query structure, selectivity, requested columns, and index coverage influence MariaDB query execution plans.

The experiments reinforced an important database engineering principle:

**Good query optimization is not simply about creating indexes. It is about writing efficient predicates, retrieving only necessary columns, and understanding why the optimizer chooses a particular execution plan.**

No database records or indexes were modified during these experiments.