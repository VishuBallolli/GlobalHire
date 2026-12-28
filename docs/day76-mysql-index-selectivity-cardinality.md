# Day 76 – Advanced MySQL Performance Engineering: Index Selectivity, Cardinality and Optimizer Decisions

## 1. Learning Objectives

Today's session focused on understanding how MySQL evaluates indexes and chooses query execution plans.

Topics covered:

- Index selectivity and distinct values.
- Index cardinality and statistics.
- MySQL optimizer decisions.
- EXPLAIN execution plans.
- Composite index leftmost-prefix rule.
- FORCE INDEX and IGNORE INDEX.
- Indexed lookups versus full table scans.
- Practical query performance benchmarking.

## 2. Benchmark Environment

| Property | Value |
|---|---|
| Database | globalhire_benchmark_day66 |
| Table | benchmark_jobs |
| Total records | 50,000 |
| Database server | MariaDB 10.4.32 |
| Host | 127.0.0.1 |
| Port | 3307 |

All experiments were performed against the isolated benchmark database.

## 3. Understanding Index Selectivity

Selectivity measures how effectively a column distinguishes individual records.

Formula:

`Selectivity = (Distinct values / Total rows) × 100`

Actual distinct values:

| Column | Distinct Values | Selectivity |
|---|---:|---:|
| country | 5 | 0.01% |
| company | 100 | 0.20% |
| salary | 50,000 | 100% |

Observations:

- Country has low selectivity because only five different countries exist.
- Company has higher selectivity than country.
- Salary has very high selectivity because every salary value in this dataset is distinct.

Higher selectivity can make an index more useful for equality searches, but the optimizer also considers query patterns, available indexes, and estimated execution costs.

## 4. Country Distribution Analysis

The country distribution query showed:

| Country | Records | Percentage |
|---|---:|---:|
| Germany | 10,000 | 20% |
| USA | 10,000 | 20% |
| Canada | 10,000 | 20% |
| UK | 10,000 | 20% |
| India | 10,000 | 20% |

The distribution was perfectly balanced.

## 5. Understanding Optimizer Decisions

Query:

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE country = 'India';
```

Observed plan:

- type: ref
- key: idx_benchmark_country
- estimated rows: 17,998
- Extra: Using index condition

The optimizer selected the standalone country index.

The estimated row count was higher than the actual matching rows of 10,000. This demonstrated that EXPLAIN row estimates are not necessarily exact.

## 6. Full Table Scan Comparison

Query:

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
IGNORE INDEX (
    idx_benchmark_country,
    idx_benchmark_company,
    idx_country_company,
    idx_country_salary,
    idx_country_salary_company
)
WHERE country = 'India';
```

Observed:

- type: ALL
- key: NULL
- estimated rows: 50,096
- Extra: Using where

IGNORE INDEX affected only this query. It did not delete or modify any index.

## 7. Composite Index and Leftmost-Prefix Rule

Existing composite index:

```sql
(country, salary)
```

This index can support queries filtering by:

- country
- country and salary together

However, it generally cannot efficiently support a query filtering only by salary because salary is not the leading column.

This explained why the salary-only query initially used a full table scan.

## 8. Optimizer Estimates and Actual Rows

Combined query:

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE country = 'India'
AND salary = 80000;
```

Observed estimated rows: 1.

Actual matching rows:

```sql
SELECT
    country,
    salary,
    COUNT(*) AS actual_matching_rows
FROM benchmark_jobs
WHERE country = 'India'
AND salary = 80000
GROUP BY country, salary;
```

Actual result: 1 row.

The optimizer estimate matched the actual result in this experiment.

## 9. Index Statistics and ANALYZE TABLE

Command:

```sql
ANALYZE TABLE benchmark_jobs;
```

The command completed successfully.

After refreshing statistics, some company cardinality estimates changed.

Important distinction:

- COUNT(DISTINCT column) gives the actual distinct count for the query's current data.
- SHOW INDEX displays MySQL's estimated index cardinality.
- Cardinality estimates are not guaranteed to equal actual distinct values.

## 10. Standalone Salary Index Experiment

Before creating the salary index:

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE salary = 80000;
```

Observed:

- type: ALL
- possible_keys: NULL
- key: NULL
- estimated rows: 50,096
- Extra: Using where

The composite country-salary index could not efficiently support this salary-only search.

After explicit approval, we created:

```sql
CREATE INDEX idx_benchmark_salary
ON benchmark_jobs (salary);
```

The index was successfully created in the isolated benchmark database.

After creation, the same EXPLAIN query showed:

- type: ref
- key: idx_benchmark_salary
- estimated rows: 1

This demonstrated how a suitable standalone index can change the optimizer's execution plan.

## 11. Indexed Query vs Full Table Scan Benchmark

Both tests used the same query and returned the same record.

Indexed query:

```sql
SELECT *
FROM benchmark_jobs
WHERE salary = 80000;
```

Warm-run measurements:

| Run | Time |
|---|---:|
| 1 | 0.0009 s |
| 2 | 0.0013 s |
| 3 | 0.0006 s |
| 4 | 0.0008 s |
| 5 | 0.0007 s |

Average: 0.00086 seconds.

Median: 0.0008 seconds.

Full table scan:

```sql
SELECT *
FROM benchmark_jobs
IGNORE INDEX (idx_benchmark_salary)
WHERE salary = 80000;
```

Measurements:

| Run | Time |
|---|---:|
| 1 | 0.0310 s |
| 2 | 0.0329 s |
| 3 | 0.0287 s |
| 4 | 0.0307 s |
| 5 | 0.0331 s |

Average: 0.03128 seconds.

Median: 0.0310 seconds.

The observed warm-run averages showed approximately 36.4 times faster execution with the salary index.

Important limitation:

These are local phpMyAdmin measurements, not controlled production benchmarks. Cache state, client overhead, and server conditions can affect the timings. The results demonstrate the behavior observed in this experiment, not a guaranteed performance improvement in every environment.

## 12. Final Index Inventory

The final SHOW INDEX output confirmed:

| Index | Columns |
|---|---|
| PRIMARY | id |
| idx_benchmark_country | country |
| idx_benchmark_company | company |
| idx_country_company | country, company |
| idx_country_salary | country, salary |
| idx_country_salary_company | country, salary, company |
| idx_benchmark_salary | salary |

All indexes remained present at the end of the experiment.

No indexes were deleted during this session.

## 13. Important Engineering Lessons

1. Selectivity helps explain how effectively a column filters records.
2. Cardinality represents estimated distinct index values.
3. MySQL's optimizer uses statistics and cost estimates when selecting an execution plan.
4. EXPLAIN helps identify index usage and full table scans.
5. Composite indexes follow the leftmost-prefix rule.
6. FORCE INDEX and IGNORE INDEX are useful for controlled experiments, but should not be applied blindly in production.
7. Standalone indexes can support queries that composite indexes cannot efficiently serve.
8. Additional indexes consume storage and introduce write-maintenance overhead.
9. Query timings should be measured consistently and interpreted carefully.
10. An index should be evaluated against real query patterns rather than added automatically.

## 14. Day 76 Conclusion

Day 76 provided practical experience with MySQL index selectivity, cardinality, optimizer decisions, and execution-plan analysis.

The salary-index experiment demonstrated the difference between an indexed lookup and a full table scan using the same query.

This session strengthened practical database performance engineering skills and provided a foundation for making evidence-based indexing decisions.

**Status: Day 76 practical experiments and documentation completed.**