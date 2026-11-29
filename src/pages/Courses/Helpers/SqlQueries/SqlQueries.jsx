import Heading from "@components/Course/Heading";
import CourseSnippet from "@/components/Course/CourseSnippet";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function SqlQueries() {
  return (
    <>
      <Heading
      headingLevel="h3"
        heading="SELECT"
      />
      <CourseSnippet
        heading={"SELECT"}
        snippetCode={"SELECT * FROM [table]"}
        commentExplanation={"Simple SQL Query to Select everything"}
        id="simple-select"
      />
      <CourseSnippet
        heading="SELECT columns"
        snippetCode={`SELECT [col_1], [col_2], [col_3] 
          FROM [table_name];`}
        commentExplanation="Retrieve specific columns for all records. Replace [col_X] with the required column names."
        id="sql-select-projection"
      />

      <CourseSnippet
        heading="SELECT condition"
        snippetCode={`SELECT * FROM [table_name] 
          WHERE [status_column] = 'ACTIVE';`}
        commentExplanation="Filter the dataset based on a single condition (e.g., =, >, <, !=). Replace placeholders with your values."
        id="sql-select-where"
      />

      <CourseSnippet
        heading="SELECT (AND/OR)"
        snippetCode={`SELECT [name], [price] FROM [products] 
          WHERE [category] = 'Electronics' AND [price] < 500;`}
        commentExplanation="Use AND to require both conditions to be true, or OR for at least one condition to be true."
        id="sql-select-and-or"
      />
      <CourseSnippet
        heading="SELECT (BETWEEN/IN)"
        snippetCode={`SELECT [order_id], [order_date] FROM [orders] 
          WHERE [order_date] BETWEEN '2025-01-01' 
          AND '2025-01-31' AND [customer_id] IN (101, 105, 120);`}
        commentExplanation="Use BETWEEN for ranges (inclusive) and IN for checking against a list of discrete values."
        id="sql-select-between-in"
      />
      <CourseSnippet
        heading="SELECT (LIKE)"
        snippetCode={`SELECT [contact_name] FROM [customers] 
          WHERE [contact_name] LIKE 'Smi%';`}
        commentExplanation="Use the LIKE operator with the % wildcard (matches any sequence) to search for patterns in strings."
        id="sql-select-like"
      />

      <CourseSnippet
        heading="SELECT (COUNT, SUM, AVG, MIN, MAX)"
        snippetCode={`SELECT COUNT(*) AS total_count, 
          AVG([sales_amount]) AS average_sale 
          FROM [sales_table];`}
        commentExplanation="Calculate a single summary value across all records using common aggregate functions."
        id="sql-select-aggregate"
      />
      <CourseSnippet
        heading="SELECT (GROUP BY)"
        snippetCode={`SELECT [department], COUNT(*) AS total_employees 
          FROM [employees] GROUP BY [department];`}
        commentExplanation="Calculate summary statistics for different groups. All non-aggregated columns must be in the GROUP BY clause."
        id="sql-select-groupby"
      />
      <CourseSnippet
        heading="SELECT (HAVING)"
        snippetCode={`SELECT [country], SUM([amount]) 
          FROM [transactions] GROUP BY [country] 
          HAVING SUM([amount]) > 10000;`}
        commentExplanation="HAVING filters the results of an aggregation (the groups) AFTER they are calculated. Use WHERE to filter rows BEFORE aggregation."
        id="sql-select-having"
      />
      <CourseSnippet
        heading="SELECT Inner Join"
        snippetCode={`SELECT T1.[col_A], T2.[col_B] 
          FROM [Table_1] AS T1 
          INNER JOIN [Table_2] AS T2 ON T1.[key_id] = T2.[foreign_key_id];`}
        commentExplanation="Retrieve only records that have matching values in both tables being joined. Use AS for table aliases."
        id="sql-select-inner-join"
      />
      <CourseSnippet
        heading="SELECT Left (Outer) Join"
        snippetCode={`SELECT C.[name], O.[order_id] 
          FROM [customers] AS C 
          LEFT JOIN [orders] AS O ON C.[id] = O.[customer_id];`}
        commentExplanation="Retrieve all records from the LEFT table (C), and matched records from the right table (O). Right-side columns are NULL if no match is found."
        id="sql-select-left-join"
      />
      <Heading
      headingLevel="h3"
        heading="SELECT ADVANCED"
      />
      <CourseSnippet
        heading="SELECT Subquery"
        snippetCode={`SELECT [product_name], [price] 
  FROM [products] 
  WHERE [product_id] IN (
    SELECT [product_id] 
    FROM [inventory] 
    WHERE [stock_level] < 10
  );`}
        commentExplanation="Filter the outer query based on results from an inner query. The inner query runs first, and its result set is used by the outer query."
        id="sql-select-subquery-where"
      />
      <CourseSnippet
        heading="SELECT (Scalar Value)"
        snippetCode={`SELECT 
  [department], 
  [salary],
  (
    SELECT AVG([salary]) 
    FROM [employees] 
    WHERE [department] = E.[department]
  ) AS dept_average 
  FROM [employees] AS E;`}
        commentExplanation="Return a single, aggregated value (scalar) for each row of the outer query. This is often an alternative to a Window Function."
        id="sql-select-subquery-scalar"
      />
      <CourseSnippet
        heading="SELECT (UNION)"
        snippetCode={`SELECT [col_1], [col_2] FROM [table_A] 
  WHERE [status] = 'NEW'
  
  UNION 
  
  SELECT [col_1], [col_2] FROM [table_B] 
  WHERE [category] = 'URGENT';`}
        commentExplanation="Combine the result sets of two or more SELECT statements. UNION removes duplicate rows between the result sets; UNION ALL includes duplicates."
        id="sql-select-union"
      />

      <CourseSnippet
        heading="SELECT Common Table Expression "
        snippetCode={`WITH low_stock AS (
  SELECT [product_id], [stock_level] 
  FROM [inventory] 
  WHERE [stock_level] < 20
)
SELECT P.[name], L.[stock_level] 
FROM [products] AS P 
INNER JOIN low_stock AS L 
ON P.[id] = L.[product_id];`}
        commentExplanation="Use the WITH clause to define a temporary, named result set that can be referenced within a single SELECT, INSERT, UPDATE, or DELETE statement. Great for readability."
        id="sql-select-cte"
      />
      <CourseSnippet
        heading="SELECT (ROW_NUMBER)"
        snippetCode={`SELECT 
  [user_id], 
  [login_time],
  ROW_NUMBER() OVER (
    PARTITION BY [user_id] 
    ORDER BY [login_time] DESC
  ) AS rn 
  FROM [login_history] 
  WHERE rn = 1;`}
        commentExplanation="Assign a sequential integer to rows within a partition (a group of rows) defined by the OVER clause. Used here to find the latest login (rn=1) for each user."
        id="sql-select-window-rownum"
      />
      <CourseSnippet
        heading="SELECT (RANK)"
        snippetCode={`SELECT [name], [score], 
  RANK() OVER (
    ORDER BY [score] DESC
  ) AS global_rank 
  FROM [leaderboard];`}
        commentExplanation="Assign a rank to each row within the result set. If rows have the same value, they receive the same rank, and the next rank skips a number (e.g., 1, 2, 2, 4)."
        id="sql-select-window-rank"
      />
      <Heading
      headingLevel="h3"
        heading="INSERT"
      />
      <CourseSnippet
        heading="INSERT - Full Row"
        snippetCode={`INSERT INTO [table_name] 
  ([col_1], [col_2], [col_3]) 
  VALUES 
  ('[value_1]', '[value_2]', [value_3]);`}
        commentExplanation="Insert a complete new row. Ensure the number and order of columns match the values. Omit columns that auto-generate (like primary keys)."
        id="sql-insert-full"
      />
      <CourseSnippet
        heading="INSERT - Partial Columns"
        snippetCode={`INSERT INTO [table_name] ([name], [status]) 
  VALUES ('New Item', 'PENDING');`}
        commentExplanation="Insert a new row, relying on the database to use default values for any columns not explicitly listed."
        id="sql-insert-partial"
      />
      <Heading
      headingLevel="h3"
        heading="UPDATE"
      />
      <CourseSnippet
        heading="UPDATE - Single Column"
        snippetCode={`UPDATE [table_name] 
  SET [status_column] = 'ARCHIVED' 
  WHERE [id_column] = [record_id];`}
        commentExplanation="CRITICAL: Update specific column values for rows meeting a criteria. The WHERE clause is essential to avoid updating the entire table."
        id="sql-update-single"
      />
      <CourseSnippet
        heading="UPDATE - Multiple Columns"
        snippetCode={`UPDATE [employees] 
  SET [department] = 'HR', 
  [salary] = [salary] * 1.05 
  WHERE [hire_date] < '2020-01-01';`}
        commentExplanation="Update multiple fields simultaneously. The update expression can be based on the column's current value (e.g., salary increase)."
        id="sql-update-multiple"
      />
      <Heading
      headingLevel="h3"
        heading="DELETE"
      />
      <CourseSnippet
        heading="DELETE - Filtered Rows"
        snippetCode={`DELETE FROM [table_name] 
  WHERE [created_at] < NOW() - INTERVAL '1 year';`}
        commentExplanation="DANGEROUS: Delete one or more rows. Use a restrictive WHERE clause to avoid deleting all data! Test SELECT first."
        id="sql-delete-where"
      />
      <CourseSnippet
        heading="DELETE - All Rows (TRUNCATE)"
        snippetCode={`TRUNCATE TABLE [table_name];`}
        commentExplanation="Immediately removes ALL rows from a table. This operation is generally faster and often cannot be rolled back (unlike DELETE without a WHERE clause)."
        id="sql-truncate"
      />
    </>
  );
}

export default memo(SqlQueries);
