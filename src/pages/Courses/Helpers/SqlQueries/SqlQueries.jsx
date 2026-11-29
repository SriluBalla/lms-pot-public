import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import CourseSnippet from "@components/Course/CourseSnippet";
import { memo } from "react";

function SqlQueries() {
  return (
    <>
      <CourseContent
        colorClass="lite-blue-r"
        id="sql-toolkit-intro"
      >
        <p>
          The browser interface renders cached state and optimistic confirmations; the database table holds the unvarnished record of what actually committed. Direct SQL inspection exposes silent truncation, orphaned child rows, duplicate transactions, and masked API errors that surface-level UI checks miss.
        </p>
        <p>
          The templates below provide copy-paste SQL patterns organized from foundational state lookups to multi-table diagnostics and controlled test-data mutations.
        </p>
      </CourseContent>

      <Callout type="tip" title="How to Use These Copy-Paste Templates" colorClass="green" id="sql-copy-callout">
        Every snippet below can be copied directly into a SQL client (pgAdmin, DBeaver, Supabase SQL Editor, or SSMS). Replace bracketed tokens such as <code>[table_name]</code> and <code>[col_1]</code> with target schema identifiers. Execute <code>SELECT</code> audits against read-only lower-environment replicas, and always preview target rows with a <code>SELECT</code> statement before running <code>UPDATE</code> or <code>DELETE</code> mutations.
      </Callout>

      {/* =========================================================
          1. FOUNDATIONAL SELECT QUERIES
         ========================================================= */}
      <Heading
        
        heading="Foundational Retrieval & Filtering (SELECT)"
        id="sql-section-select"
      />

      <CourseSnippet
        heading="Full-Row Record Inspection (SELECT *)"
        snippetCode={`SELECT * FROM [table_name] LIMIT 25;`}
        commentExplanation="Inspects all columns and raw data types for a small sample of rows. Useful when first exploring an unfamiliar table to verify column naming, default values, and nullability."
        id="simple-select"
      />

      <CourseSnippet
        heading="Targeted Column Projection (SELECT Columns)"
        snippetCode={`SELECT [col_1], [col_2], [col_3]
FROM [table_name];`}
        commentExplanation="Retrieves only relevant columns across records. Keeps query exports lightweight when attaching database evidence to technical issue reports."
        id="sql-select-projection"
      />

      <CourseSnippet
        heading="Single-Condition State Lookup (WHERE)"
        snippetCode={`SELECT * FROM [table_name]
WHERE [status_column] = 'ACTIVE';`}
        commentExplanation="Filters records matching an exact state (=, >, <, !=). Essential for locating qualifying test accounts or confirming a status transition after a UI action."
        id="sql-select-where"
      />

      <CourseSnippet
        heading="Compound Condition Filtering (AND / OR)"
        snippetCode={`SELECT [name], [price] FROM [products]
WHERE [category] = 'Electronics' AND [price] < 500;`}
        commentExplanation="Combines multiple business rules. Use AND when all conditions must hold simultaneously; use OR when any matching branch qualifies."
        id="sql-select-and-or"
      />

      <CourseSnippet
        heading="Date Range & Discrete Set Lookup (BETWEEN / IN)"
        snippetCode={`SELECT [order_id], [order_date] FROM [orders]
WHERE [order_date] BETWEEN '2026-01-01' AND '2026-01-31'
  AND [customer_id] IN (101, 105, 120);`}
        commentExplanation="Audits records within an inclusive time window (BETWEEN) or across a known list of entity IDs (IN)—ideal for isolating batch imports or multi-user test runs."
        id="sql-select-between-in"
      />

      <CourseSnippet
        heading="Wildcard String Pattern Search (LIKE)"
        snippetCode={`SELECT [contact_name] FROM [customers]
WHERE [contact_name] LIKE 'Smi%';`}
        commentExplanation="Matches partial text patterns using % (zero or more characters) or _ (single character). Helpful for locating synthetic test accounts created with a shared prefix."
        id="sql-select-like"
      />

      <CourseSnippet
        heading="Latest Writes & Deterministic Pagination (ORDER BY + LIMIT)"
        snippetCode={`SELECT * FROM [orders]
WHERE [user_id] = 123
ORDER BY [created_at] DESC, [id] DESC
LIMIT 10;`}
        commentExplanation="Fetches the most recent records immediately after submitting a form. Including the primary key ([id] DESC) as a secondary sort prevents non-deterministic row shuffling when batch records share identical timestamps."
        id="sql-select-latest"
      />

      {/* =========================================================
          2. AGGREGATION & RELATIONAL JOINS
         ========================================================= */}
      <Heading
        
        heading="Aggregation & Multi-Table Joins"
        id="sql-section-joins"
      />

      <CourseSnippet
        heading="Summary Metrics (COUNT, SUM, AVG, MIN, MAX)"
        snippetCode={`SELECT COUNT(*) AS total_count,
       AVG([sales_amount]) AS average_sale
FROM [sales_table];`}
        commentExplanation="Computes aggregate totals across a dataset to verify whether dashboard summary widgets match actual persisted table math."
        id="sql-select-aggregate"
      />

      <CourseSnippet
        heading="Category Breakdown (GROUP BY)"
        snippetCode={`SELECT [department], COUNT(*) AS total_employees
FROM [employees]
GROUP BY [department];`}
        commentExplanation="Partitions rows into distinct buckets to audit record distribution across statuses, roles, or tenants. Every non-aggregated column in SELECT must appear in GROUP BY."
        id="sql-select-groupby"
      />

      <CourseSnippet
        heading="Post-Aggregation & Duplicate Audit (GROUP BY + HAVING)"
        snippetCode={`SELECT [email], COUNT(*) AS duplicate_count
FROM [users]
GROUP BY [email]
HAVING COUNT(*) > 1;`}
        commentExplanation="Filters aggregated groups after calculation (whereas WHERE filters raw rows beforehand). Exposes duplicate records caused by double-submit race conditions or missing unique constraints."
        id="sql-select-having"
      />

      <CourseSnippet
        heading="Matched Cross-Table Verification (INNER JOIN)"
        snippetCode={`SELECT T1.[col_A], T2.[col_B]
FROM [Table_1] AS T1
INNER JOIN [Table_2] AS T2
  ON T1.[key_id] = T2.[foreign_key_id];`}
        commentExplanation="Returns only records where matching keys exist in both tables. Confirms that relational writes committed across parent and child entities together."
        id="sql-select-inner-join"
      />

      <CourseSnippet
        heading="Unmatched & Orphaned Record Audit (LEFT JOIN)"
        snippetCode={`SELECT C.[id], C.[name], O.[order_id]
FROM [customers] AS C
LEFT JOIN [orders] AS O
  ON C.[id] = O.[customer_id]
WHERE O.[order_id] IS NULL;`}
        commentExplanation="Preserves every row from the left table even when no match exists on the right (returning NULL). Adding WHERE right.id IS NULL immediately isolates broken foreign-key cascades or unlinked parent records."
        id="sql-select-left-join"
      />

      {/* =========================================================
          3. ADVANCED DIAGNOSTICS & SCHEMA AUDITS
         ========================================================= */}
      <Heading
        
        heading="Advanced Diagnostics, Window Functions & Schema Audits"
        id="sql-section-advanced"
      />

      <CourseSnippet
        heading="Nested Filter Lookup (Subquery in WHERE)"
        snippetCode={`SELECT [product_name], [price]
FROM [products]
WHERE [product_id] IN (
  SELECT [product_id]
  FROM [inventory]
  WHERE [stock_level] < 10
);`}
        commentExplanation="Filters outer records using a dynamic ID list resolved by an inner query—useful when qualifying entities depend on state stored in a separate table."
        id="sql-select-subquery-where"
      />

      <CourseSnippet
        heading="Row-Level Benchmark Comparison (Scalar Subquery)"
        snippetCode={`SELECT [department],
       [salary],
       (
         SELECT AVG([salary])
         FROM [employees]
         WHERE [department] = E.[department]
       ) AS dept_average
FROM [employees] AS E;`}
        commentExplanation="Computes a single correlated value per row so individual records can be audited directly against group averages or thresholds."
        id="sql-select-subquery-scalar"
      />

      <CourseSnippet
        heading="Cross-Table Result Consolidation (UNION / UNION ALL)"
        snippetCode={`SELECT [col_1], [col_2] FROM [table_A]
WHERE [status] = 'NEW'

UNION

SELECT [col_1], [col_2] FROM [table_B]
WHERE [category] = 'URGENT';`}
        commentExplanation="Combines rows from multiple queries sharing matching column structures. UNION deduplicates identical rows; UNION ALL retains every row for full-volume reconciliation."
        id="sql-select-union"
      />

      <CourseSnippet
        heading="Readable Multi-Step Query (Common Table Expression / CTE)"
        snippetCode={`WITH low_stock AS (
  SELECT [product_id], [stock_level]
  FROM [inventory]
  WHERE [stock_level] < 20
)
SELECT P.[name], L.[stock_level]
FROM [products] AS P
INNER JOIN low_stock AS L
  ON P.[id] = L.[product_id];`}
        commentExplanation="Defines a temporary named result set via WITH so complex multi-join audits remain modular, readable, and easy to debug step by step."
        id="sql-select-cte"
      />

      <CourseSnippet
        heading="Latest Event Per Entity (ROW_NUMBER Window Function)"
        snippetCode={`WITH ranked_logins AS (
  SELECT [user_id],
         [login_time],
         ROW_NUMBER() OVER (
           PARTITION BY [user_id]
           ORDER BY [login_time] DESC
         ) AS rn
  FROM [login_history]
)
SELECT [user_id], [login_time]
FROM ranked_logins
WHERE rn = 1;`}
        commentExplanation="Assigns a sequential row number within each user partition ordered by newest timestamp, isolating the single most recent event per account."
        id="sql-select-window-rownum"
      />

      <CourseSnippet
        heading="Tie-Aware Ordering Audit (RANK Window Function)"
        snippetCode={`SELECT [name],
       [score],
       RANK() OVER (
         ORDER BY [score] DESC
       ) AS global_rank
FROM [leaderboard];`}
        commentExplanation="Assigns identical ranks to tied values and skips subsequent numbers (1, 2, 2, 4)—useful for verifying leaderboard, pricing tier, or priority tie-breaking rules."
        id="sql-select-window-rank"
      />

      <CourseSnippet
        heading="Column Length & Type Audit (information_schema)"
        snippetCode={`SELECT column_name,
       data_type,
       character_maximum_length,
       is_nullable
FROM information_schema.columns
WHERE table_name = '[table_name]';`}
        commentExplanation="Inspects underlying column constraints directly from the database catalog to uncover tight VARCHAR limits that silently truncate long UI inputs."
        id="sql-schema-columns"
      />

      {/* =========================================================
          4. CONTROLLED DATA SETUP & CLEANUP (DML)
         ========================================================= */}
      <Heading
        
        heading="Controlled Test-Data Setup (INSERT)"
        id="sql-section-insert"
      />

      <CourseSnippet
        heading="Seed Complete Record (INSERT Full Row)"
        snippetCode={`INSERT INTO [table_name] ([col_1], [col_2], [col_3])
VALUES ('[value_1]', '[value_2]', [value_3]);`}
        commentExplanation="Seeds a deterministic prerequisite record directly into a lower environment when UI setup is slow or blocked. Omit auto-generated primary key columns."
        id="sql-insert-full"
      />

      <CourseSnippet
        heading="Seed Minimal Record with Defaults (INSERT Partial Columns)"
        snippetCode={`INSERT INTO [table_name] ([name], [status])
VALUES ('New Item', 'PENDING');`}
        commentExplanation="Inserts only required fields so database-level default constraints (timestamps, flags, counters) can be verified upon creation."
        id="sql-insert-partial"
      />

      <Heading
        
        heading="State Mutation & Edge-Case Simulation (UPDATE)"
        id="sql-section-update"
      />

      <CourseSnippet
        heading="Targeted Single-Column Mutation (UPDATE)"
        snippetCode={`UPDATE [table_name]
SET [status_column] = 'ARCHIVED'
WHERE [id_column] = [record_id];`}
        commentExplanation="Simulates backend state transitions (such as expired trials or archived records) without waiting for batch jobs. Always scope with a specific WHERE key."
        id="sql-update-single"
      />

      <CourseSnippet
        heading="Multi-Column Calculated Update (UPDATE)"
        snippetCode={`UPDATE [employees]
SET [department] = 'HR',
    [salary] = [salary] * 1.05
WHERE [hire_date] < '2020-01-01';`}
        commentExplanation="Updates multiple fields in a single atomic statement, including relative calculations derived from existing column values."
        id="sql-update-multiple"
      />

      <Heading
        
        heading="Post-Test Teardown & Cleanup (DELETE / TRUNCATE)"
        id="sql-section-delete"
      />

      <CourseSnippet
        heading="Targeted Test-Record Teardown (DELETE + WHERE)"
        snippetCode={`DELETE FROM [table_name]
WHERE [created_at] < NOW() - INTERVAL '1 year';`}
        commentExplanation="Removes synthetic test rows after execution so repeated runs never collide on stale state. Run an identical SELECT query first to confirm the exact rows affected."
        id="sql-delete-where"
      />

      <CourseSnippet
        heading="Full Sandbox Table Reset (TRUNCATE)"
        snippetCode={`TRUNCATE TABLE [table_name];`}
        commentExplanation="Purges every row in a lower-environment staging table instantaneously without logging individual row deletions. Typically non-recoverable—use strictly on isolated test tables."
        id="sql-truncate"
      />
    </>
  );
}

export default memo(SqlQueries);