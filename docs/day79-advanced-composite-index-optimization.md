# Day 79 – Advanced MySQL Query Optimization: Composite Indexes and Covering Indexes

## Objective

Understand how MariaDB selects composite indexes, applies the leftmost prefix rule, and uses covering indexes to optimize database queries.

## Environment

- Database: `globalhire_benchmark_day66`
- Database engine: MariaDB
- Version: `10.4.32-MariaDB`
- Port: `3307`
- Table: `benchmark_jobs`
- Total rows: Approximately 50,096
- Tool: phpMyAdmin through XAMPP

## 1. Existing Index Analysis

Executed:

```sql
SHOW INDEX FROM benchmark_jobs;
```

Identified seven indexes:

| Index | Columns |
|---|---|
| PRIMARY | id |
| idx_benchmark_country | country |
| idx_benchmark_company | company |
| idx_country_company | country, company |
| idx_country_salary | country, salary |
| idx_country_salary_company | country, salary, company |
| idx_benchmark_salary | salary |

All indexes use BTREE.

## 2. Composite Index Optimization

Query:

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE country = 'India'
AND salary > 50000;
```

Observed:

- Access type: `ref`
- Selected index: `idx_country_salary`
- Estimated rows: 14,976
- Extra: `Using index condition`

MariaDB selected the composite country-salary index because the query filters using both indexed columns.

## 3. Country-Only Index Analysis

Query:

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE country = 'India';
```

Observed:

- Access type: `ref`
- Selected index: `idx_benchmark_country`
- Estimated rows: 17,998
- Extra: `Using index condition`

The optimizer selected the standalone country index.

## 4. Leftmost Prefix Rule

Query:

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE salary > 50000;
```

Observed:

- Access type: `ALL`
- Possible key: `idx_benchmark_salary`
- Selected key: `NULL`
- Estimated rows: 50,096
- Extra: `Using where`

The composite index `(country, salary)` is not a normal direct lookup path for a salary-only condition because its leading column is country.

MariaDB considered the standalone salary index but selected a full table scan for this full-row query.

## 5. Covering Index Optimization

Query:

```sql
EXPLAIN
SELECT salary
FROM benchmark_jobs
WHERE salary > 50000;
```

Observed:

- Access type: `range`
- Selected index: `idx_benchmark_salary`
- Estimated rows: 25,048
- Extra: `Using where; Using index`

The requested salary column is available directly in the index.

This is a covering-index query.

## 6. Primary Key and Secondary Index Experiment

Query:

```sql
EXPLAIN
SELECT id, salary
FROM benchmark_jobs
WHERE salary > 50000;
```

Observed:

- Access type: `range`
- Selected index: `idx_benchmark_salary`
- Estimated rows: 25,048
- Extra: `Using where; Using index`

The query is also covered by the salary index.

In InnoDB, secondary index entries contain the primary-key value. Therefore, the salary index can provide both `salary` and `id`.

Verified using:

```sql
SHOW KEYS FROM benchmark_jobs
WHERE Key_name = 'PRIMARY';
```

Confirmed:

- Primary-key column: `id`
- Index type: `BTREE`
- Non-unique: `0`
- Cardinality: 50,096

## 7. Key Learnings

1. Composite indexes support queries using their leading columns.
2. Index column order matters.
3. The leftmost prefix rule is important when designing composite indexes.
4. The optimizer chooses an index based on estimated cost.
5. A possible index is not necessarily the selected index.
6. Covering indexes can avoid additional table-row lookups.
7. InnoDB secondary indexes contain primary-key values.
8. `EXPLAIN` helps us understand database execution plans.

## Conclusion

Day 79 provided practical experience with composite indexes, index selection, the leftmost prefix rule, covering indexes, and InnoDB secondary-index behavior.

All experiments were performed using read-only queries and EXPLAIN. No database rows or indexes were modified.

**Status: Day 79 completed - Documentation prepared.**