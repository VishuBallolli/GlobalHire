
# Day 80 – Advanced MySQL Query Optimization: Index Merge Optimization and Multiple Index Usage

## 1. Objective

Study how MariaDB uses multiple indexes to execute queries and understand Index Merge optimization.

Practical goals:

- Understand Index Merge optimization.
- Explore Index Merge Sort Union.
- Investigate Index Merge Intersection.
- Compare single-column and composite indexes.
- Use EXPLAIN and EXPLAIN FORMAT=JSON.
- Measure actual execution using ANALYZE FORMAT=JSON.
- Understand why fewer scanned rows do not always mean faster execution.

## 2. Environment

- Project: GlobalHire
- Database: globalhire_benchmark_day66
- Table: benchmark_jobs
- Database server: MariaDB 10.4.32
- Environment: XAMPP and phpMyAdmin
- Port: 3307
- Total table rows: 50,000

## 3. Existing Indexes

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

## 4. Index Merge with OR

Query:

```sql
EXPLAIN
SELECT *
FROM benchmark_jobs
WHERE country = 'India'
OR salary > 50000;
```

Observed execution plan:

- Access type: ALL
- Selected key: NULL
- Estimated rows: 50,096
- Extra: Using where

MariaDB selected a full table scan instead of Index Merge.

A second experiment with salary > 90000 also selected a full table scan.

## 5. Testing a Covering Index

Query:

```sql
EXPLAIN
SELECT id
FROM benchmark_jobs
WHERE country = 'India'
OR salary > 90000;
```

Observed:

- Access type: index
- Selected key: idx_country_salary
- Estimated rows: 50,096
- Extra: Using where; Using index

This was a full covering-index scan, not Index Merge.

## 6. Index Merge with Single-Column Indexes

To investigate Index Merge, composite indexes were excluded from the query:

```sql
EXPLAIN
SELECT id
FROM benchmark_jobs
IGNORE INDEX (
    idx_country_company,
    idx_country_salary,
    idx_country_salary_company
)
WHERE country = 'India'
OR salary > 90000;
```

MariaDB still selected a full scan.

A more selective query was tested:

```sql
EXPLAIN
SELECT id
FROM benchmark_jobs
FORCE INDEX (
    idx_benchmark_country,
    idx_benchmark_salary
)
WHERE country = 'India'
OR salary > 120000;
```

Observed:

- Access type: index_merge
- Indexes: idx_benchmark_country and idx_benchmark_salary
- Extra: Using sort_union(idx_benchmark_country,idx_benchmark_salary); Using where
- Estimated rows: 40,462

This confirmed Index Merge Sort Union.

## 7. Understanding Sort Union

The Sort Union strategy:

1. Retrieves matching row references from the country index.
2. Retrieves matching row references from the salary index.
3. Sorts and combines the row references.
4. Removes duplicate row references.
5. Applies the remaining query condition.

JSON EXPLAIN confirmed:

```json
{
  "access_type": "index_merge",
  "index_merge": {
    "sort_union": {
      "range": {
        "key": "idx_benchmark_country",
        "used_key_parts": ["country"]
      },
      "range": {
        "key": "idx_benchmark_salary",
        "used_key_parts": ["salary"]
      }
    }
  }
}
```

## 8. Actual Row Distribution

Query:

```sql
SELECT
    COUNT(*) AS total_rows,
    SUM(country = 'India') AS country_matches,
    SUM(salary > 120000) AS salary_matches,
    SUM(country = 'India' OR salary > 120000) AS combined_matches
FROM benchmark_jobs;
```

Observed:

| Metric | Rows |
|---|---:|
| Total | 50,000 |
| Country matches | 10,000 |
| Salary matches | 12,482 |
| Combined OR matches | 19,984 |

The combined OR result includes rows satisfying either condition, without counting overlapping rows twice.

## 9. Index Merge Optimizer Settings

The following settings were inspected:

```sql
SELECT
    SUBSTRING_INDEX(
        SUBSTRING_INDEX(@@optimizer_switch, 'index_merge=', -1),
        ',', 1
    ) AS index_merge,
    SUBSTRING_INDEX(
        SUBSTRING_INDEX(@@optimizer_switch, 'index_merge_union=', -1),
        ',', 1
    ) AS index_merge_union,
    SUBSTRING_INDEX(
        SUBSTRING_INDEX(@@optimizer_switch, 'index_merge_sort_union=', -1),
        ',', 1
    ) AS index_merge_sort_union;
```

All three returned `on`.

The intersection setting was also checked:

```sql
SELECT
    SUBSTRING_INDEX(
        SUBSTRING_INDEX(
            @@optimizer_switch,
            'index_merge_intersection=',
            -1
        ),
        ',', 1
    ) AS index_merge_intersection;
```

Result: `on`.

This confirms that Index Merge Intersection was enabled.

## 10. Actual Performance Comparison: OR Query

Normal optimizer:

```sql
ANALYZE FORMAT=JSON
SELECT id
FROM benchmark_jobs
WHERE country = 'India'
OR salary > 120000;
```

First measurement:

- Query-block time: 37.991 ms
- Access type: index
- Actual rows: 50,000
- Selected index: idx_country_salary
- Covering index: Yes

Second measurement:

- Query-block time: 42.117 ms
- Access type: index
- Actual rows: 50,000

Forced Index Merge:

```sql
ANALYZE FORMAT=JSON
SELECT id
FROM benchmark_jobs
FORCE INDEX (
    idx_benchmark_country,
    idx_benchmark_salary
)
WHERE country = 'India'
OR salary > 120000;
```

First measurement:

- Query-block time: 1,299.7 ms
- Actual rows: 19,984
- Access type: index_merge
- Strategy: sort_union

Second measurement:

- Query-block time: 97.921 ms
- Actual rows: 19,984
- Access type: index_merge
- Strategy: sort_union

The first forced measurement was unusually slow. Repeated measurements demonstrated significant runtime variation.

The normal optimizer plan was faster in both observed comparisons.

Important: These are individual execution measurements, not a statistically controlled benchmark. Caching and other runtime factors can influence results.

## 11. Investigating Index Merge Intersection

An AND query was tested:

```sql
EXPLAIN
SELECT id
FROM benchmark_jobs
FORCE INDEX (
    idx_benchmark_country,
    idx_benchmark_salary
)
WHERE country = 'India'
AND salary > 120000;
```

Observed:

- Access type: ref
- Selected index: idx_benchmark_country
- Estimated rows: 17,998
- Extra: Using index condition; Using where

JSON EXPLAIN confirmed that MariaDB selected only the country index.

The composite indexes were also excluded in another experiment, but MariaDB still preferred the country index.

Important finding:

Index Merge Intersection was enabled, but MariaDB did not select it in our experiments.

We did not claim a successful Intersection execution because no execution plan showed `Using intersect(...)`.

## 12. AND Query: Actual Row Distribution

Query:

```sql
SELECT
    COUNT(*) AS total_rows,
    SUM(country = 'India') AS country_matches,
    SUM(salary > 120000) AS salary_matches,
    SUM(
        country = 'India'
        AND salary > 120000
    ) AS combined_matches
FROM benchmark_jobs;
```

Observed:

| Metric | Rows |
|---|---:|
| Total rows | 50,000 |
| Country matches | 10,000 |
| Salary matches | 12,482 |
| Both conditions | 2,498 |

Only 2,498 rows satisfied both conditions.

## 13. Composite Index Comparison

Query:

```sql
EXPLAIN
SELECT id
FROM benchmark_jobs
WHERE country = 'India'
AND salary > 120000;
```

Observed:

- Access type: range
- Selected index: idx_country_salary
- Key length: 406
- Estimated rows: 2,498
- Extra: Using where; Using index

The composite index `(country, salary)` efficiently supported both conditions.

Actual execution:

```sql
ANALYZE FORMAT=JSON
SELECT id
FROM benchmark_jobs
WHERE country = 'India'
AND salary > 120000;
```

Observed:

- Query-block time: 2.3064 ms
- Access type: range
- Selected index: idx_country_salary
- Used key parts: country, salary
- Estimated rows: 2,498
- Actual rows: 2,498
- Table-operation time: 1.3107 ms
- Covering index: Yes

The estimated and actual row counts matched in this experiment.

## 14. Final Index Verification

Query:

```sql
SHOW INDEX FROM benchmark_jobs;
```

All seven expected indexes were present:

- PRIMARY
- idx_benchmark_country
- idx_benchmark_company
- idx_country_company
- idx_country_salary
- idx_country_salary_company
- idx_benchmark_salary

No persistent index changes were made during the experiments.

## 15. Key Learnings

1. Index Merge can combine multiple indexes for suitable queries.
2. Index Merge Sort Union can support OR conditions.
3. Index Merge Intersection is a separate strategy for combining index results under AND conditions.
4. Enabling an optimizer feature does not guarantee that the optimizer will select it.
5. FORCE INDEX can influence query planning but does not guarantee a particular Index Merge strategy.
6. Composite indexes can efficiently support multiple filtering conditions.
7. Covering indexes can reduce the need for additional table-row lookups.
8. Fewer rows accessed do not automatically mean faster execution.
9. EXPLAIN provides estimated execution-plan information.
10. ANALYZE FORMAT=JSON provides actual execution measurements.
11. Repeated benchmarking is important because query execution times can vary.

## 16. Conclusion

Day 80 provided practical experience with MariaDB Index Merge optimization.

Index Merge Sort Union was successfully demonstrated using two single-column indexes for an OR query.

Index Merge Intersection was enabled but was not selected by the optimizer in the tested AND queries.

The composite `(country, salary)` index provided an efficient execution plan for the AND query, returning 2,498 actual rows with a measured query-block execution time of 2.3064 ms.

The experiments reinforced the importance of examining actual execution plans, understanding index selection, and measuring query performance rather than assuming that using more indexes always improves performance.

**Status: Day 80 practical database lab completed.**
