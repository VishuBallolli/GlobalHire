# Day 72 - Database Performance Optimization: Deeper Analysis



## Objective



Analyze how data distribution, index cardinality, selectivity, and query execution plans influence MySQL query optimization.



All experiments were performed on the separate `globalhire_benchmark_day66` benchmark database using the `benchmark_jobs` table containing 50,000 records.



The actual GlobalHire application database was not modified.



## 1. Index Cardinality



Inspected indexes using:



```sql

SHOW INDEX FROM benchmark_jobs;

```



Observed approximate cardinality:



| Index | Column | Cardinality |

|---|---|---:|

| PRIMARY | id | 50,096 |

| idx_benchmark_country | country | 8 |

| idx_benchmark_company | company | 206 |

| idx_country_company | country (prefix) | 8 |

| idx_country_company | company (prefix) | 194 |



Cardinality represents an approximate optimizer estimate of distinct values in an index or index prefix. It is not necessarily the exact number of distinct values.



Actual distinct values:



- Countries: 5

- Companies: 100

- Country-company pairs: 100



## 2. Data Distribution and Selectivity



The dataset contained 50,000 records.



### Country distribution



Each of the five countries had 10,000 records, representing 20% of the dataset.



### Company distribution



Each of the 100 companies had 500 records, representing 1% of the dataset.



Filtering selectivity is calculated as:



`Matching rows / Total rows * 100`



A lower percentage generally indicates a more selective filter.



Distinct-value ratio and filtering selectivity are different measurements.





## 3. EXPLAIN Analysis



### Country-only filter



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

- Actual matching rows: 10,000



### Company-only filter



```sql

EXPLAIN

SELECT *

FROM benchmark_jobs

WHERE company = 'Company 35';

```



Observed:

- Access type: `ref`

- Selected index: `idx_benchmark_company`

- Estimated rows: 500

- Actual matching rows: 500



### Combined filters



```sql

EXPLAIN

SELECT *

FROM benchmark_jobs

WHERE country = 'India'

AND company = 'Company 35';

```



Observed:

- Access type: `index_merge`

- Indexes used: `idx_benchmark_company` and `idx_country_company`

- Estimated rows: 189

- Actual matching rows: 500

- Extra: `Using intersect(...)` and `Using where`



In this synthetic dataset, Company 35 belongs entirely to India. Therefore, all 500 records for that company match both conditions.



### Forced composite-index experiment



```sql

EXPLAIN

SELECT *

FROM benchmark_jobs FORCE INDEX (idx_country_company)

WHERE country = 'India'

AND company = 'Company 35';

```



Observed:

- Access type: `ref`

- Selected index: `idx_country_company`

- Estimated rows: 500

- Both filter values were used as constants.



`FORCE INDEX` was used only to study an alternative execution plan. It is not a general production recommendation.



## 4. Query Benchmark Results



Each query returned 500 records.



### Normal optimizer-selected query



| Run | Execution time |

|---|---:|

| 1 | 71.3 ms |

| 2 | 132.2 ms |

| 3 | 2.3 ms |

| 4 | 1.4 ms |

| **Average** | **51.8 ms** |



### Forced composite-index query



| Run | Execution time |

|---|---:|

| 1 | 18.9 ms |

| 2 | 1.0 ms |

| 3 | 0.9 ms |

| 4 | 1.2 ms |

| **Average** | **5.5 ms** |



The measured averages differed, but the small number of runs and large timing variation mean this experiment cannot establish a reliable production performance improvement.



Caching, server activity, phpMyAdmin overhead, and measurement variability may influence the observed timings.



## 5. Index Integrity Verification



After the experiments, we executed:



```sql

SHOW INDEX FROM benchmark_jobs;

```



The original indexes remained present:



- `PRIMARY` on `id`

- `idx_benchmark_country` on `country`

- `idx_benchmark_company` on `company`

- `idx_country_company` on `(country, company)`



No indexes were added or removed during the Day 72 analysis.



## 6. Key Learnings



- Index cardinality is an optimizer estimate, not an exact distinct-value count.

- Data distribution affects predicate selectivity.

- More selective predicates can reduce the number of matching rows.

- `EXPLAIN` helps reveal the optimizer's selected access strategy.

- Estimated rows and actual matching rows can differ.

- MySQL can use index merge or a composite index depending on the query and optimizer decisions.

- Composite indexes can support queries filtering on their indexed column prefixes.

- `FORCE INDEX` is useful for controlled experiments but should not be applied blindly.

- Repeated benchmarks are necessary, and caching and measurement noise must be considered.

- Index changes should be justified by representative workloads and measurements.



## 7. Experiment Scope and Limitations



- The experiment used a synthetic dataset with evenly distributed country and company values.

- Company 35 belongs entirely to India in this dataset; this relationship should not be generalized to real-world data.

- Only four timing measurements were collected per query.

- Measurements were taken through phpMyAdmin and may include interface and server overhead.

- Observed timings are experimental results, not production performance guarantees.

- No production application database or table was modified.



## Day 72 Status



Completed practical analysis of index cardinality, selectivity, execution plans, composite-index usage, benchmark timing, and index integrity.



**Next milestone:** Day 73 - Continue practical database performance analysis.


