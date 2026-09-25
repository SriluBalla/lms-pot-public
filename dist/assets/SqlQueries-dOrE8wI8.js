import{r as n,j as e,c as a}from"./index-BkI7MEUt.js";import{C as t}from"./CourseSnippet-C0_l1QVp.js";function s(){return e.jsxs(e.Fragment,{children:[e.jsx(a,{heading:"SELECT"}),e.jsx(t,{heading:"SELECT",snippetCode:"SELECT * FROM [table]",commentExplanation:"Simple SQL Query to Select everything",id:"simple-select"}),e.jsx(t,{heading:"SELECT columns",snippetCode:`SELECT [col_1], [col_2], [col_3] 
          FROM [table_name];`,commentExplanation:"Retrieve specific columns for all records. Replace [col_X] with the required column names.",id:"sql-select-projection"}),e.jsx(t,{heading:"SELECT condition",snippetCode:`SELECT * FROM [table_name] 
          WHERE [status_column] = 'ACTIVE';`,commentExplanation:"Filter the dataset based on a single condition (e.g., =, >, <, !=). Replace placeholders with your values.",id:"sql-select-where"}),e.jsx(t,{heading:"SELECT (AND/OR)",snippetCode:`SELECT [name], [price] FROM [products] 
          WHERE [category] = 'Electronics' AND [price] < 500;`,commentExplanation:"Use AND to require both conditions to be true, or OR for at least one condition to be true.",id:"sql-select-and-or"}),e.jsx(t,{heading:"SELECT (BETWEEN/IN)",snippetCode:`SELECT [order_id], [order_date] FROM [orders] 
          WHERE [order_date] BETWEEN '2025-01-01' 
          AND '2025-01-31' AND [customer_id] IN (101, 105, 120);`,commentExplanation:"Use BETWEEN for ranges (inclusive) and IN for checking against a list of discrete values.",id:"sql-select-between-in"}),e.jsx(t,{heading:"SELECT (LIKE)",snippetCode:`SELECT [contact_name] FROM [customers] 
          WHERE [contact_name] LIKE 'Smi%';`,commentExplanation:"Use the LIKE operator with the % wildcard (matches any sequence) to search for patterns in strings.",id:"sql-select-like"}),e.jsx(t,{heading:"SELECT (COUNT, SUM, AVG, MIN, MAX)",snippetCode:`SELECT COUNT(*) AS total_count, 
          AVG([sales_amount]) AS average_sale 
          FROM [sales_table];`,commentExplanation:"Calculate a single summary value across all records using common aggregate functions.",id:"sql-select-aggregate"}),e.jsx(t,{heading:"SELECT (GROUP BY)",snippetCode:`SELECT [department], COUNT(*) AS total_employees 
          FROM [employees] GROUP BY [department];`,commentExplanation:"Calculate summary statistics for different groups. All non-aggregated columns must be in the GROUP BY clause.",id:"sql-select-groupby"}),e.jsx(t,{heading:"SELECT (HAVING)",snippetCode:`SELECT [country], SUM([amount]) 
          FROM [transactions] GROUP BY [country] 
          HAVING SUM([amount]) > 10000;`,commentExplanation:"HAVING filters the results of an aggregation (the groups) AFTER they are calculated. Use WHERE to filter rows BEFORE aggregation.",id:"sql-select-having"}),e.jsx(t,{heading:"SELECT Inner Join",snippetCode:`SELECT T1.[col_A], T2.[col_B] 
          FROM [Table_1] AS T1 
          INNER JOIN [Table_2] AS T2 ON T1.[key_id] = T2.[foreign_key_id];`,commentExplanation:"Retrieve only records that have matching values in both tables being joined. Use AS for table aliases.",id:"sql-select-inner-join"}),e.jsx(t,{heading:"SELECT Left (Outer) Join",snippetCode:`SELECT C.[name], O.[order_id] 
          FROM [customers] AS C 
          LEFT JOIN [orders] AS O ON C.[id] = O.[customer_id];`,commentExplanation:"Retrieve all records from the LEFT table (C), and matched records from the right table (O). Right-side columns are NULL if no match is found.",id:"sql-select-left-join"}),e.jsx(a,{heading:"SELECT ADVANCED"}),e.jsx(t,{heading:"SELECT Subquery",snippetCode:`SELECT [product_name], [price] 
  FROM [products] 
  WHERE [product_id] IN (
    SELECT [product_id] 
    FROM [inventory] 
    WHERE [stock_level] < 10
  );`,commentExplanation:"Filter the outer query based on results from an inner query. The inner query runs first, and its result set is used by the outer query.",id:"sql-select-subquery-where"}),e.jsx(t,{heading:"SELECT (Scalar Value)",snippetCode:`SELECT 
  [department], 
  [salary],
  (
    SELECT AVG([salary]) 
    FROM [employees] 
    WHERE [department] = E.[department]
  ) AS dept_average 
  FROM [employees] AS E;`,commentExplanation:"Return a single, aggregated value (scalar) for each row of the outer query. This is often an alternative to a Window Function.",id:"sql-select-subquery-scalar"}),e.jsx(t,{heading:"SELECT (UNION)",snippetCode:`SELECT [col_1], [col_2] FROM [table_A] 
  WHERE [status] = 'NEW'
  
  UNION 
  
  SELECT [col_1], [col_2] FROM [table_B] 
  WHERE [category] = 'URGENT';`,commentExplanation:"Combine the result sets of two or more SELECT statements. UNION removes duplicate rows between the result sets; UNION ALL includes duplicates.",id:"sql-select-union"}),e.jsx(t,{heading:"SELECT Common Table Expression ",snippetCode:`WITH low_stock AS (
  SELECT [product_id], [stock_level] 
  FROM [inventory] 
  WHERE [stock_level] < 20
)
SELECT P.[name], L.[stock_level] 
FROM [products] AS P 
INNER JOIN low_stock AS L 
ON P.[id] = L.[product_id];`,commentExplanation:"Use the WITH clause to define a temporary, named result set that can be referenced within a single SELECT, INSERT, UPDATE, or DELETE statement. Great for readability.",id:"sql-select-cte"}),e.jsx(t,{heading:"SELECT (ROW_NUMBER)",snippetCode:`SELECT 
  [user_id], 
  [login_time],
  ROW_NUMBER() OVER (
    PARTITION BY [user_id] 
    ORDER BY [login_time] DESC
  ) AS rn 
  FROM [login_history] 
  WHERE rn = 1;`,commentExplanation:"Assign a sequential integer to rows within a partition (a group of rows) defined by the OVER clause. Used here to find the latest login (rn=1) for each user.",id:"sql-select-window-rownum"}),e.jsx(t,{heading:"SELECT (RANK)",snippetCode:`SELECT [name], [score], 
  RANK() OVER (
    ORDER BY [score] DESC
  ) AS global_rank 
  FROM [leaderboard];`,commentExplanation:"Assign a rank to each row within the result set. If rows have the same value, they receive the same rank, and the next rank skips a number (e.g., 1, 2, 2, 4).",id:"sql-select-window-rank"}),e.jsx(a,{heading:"INSERT"}),e.jsx(t,{heading:"INSERT - Full Row",snippetCode:`INSERT INTO [table_name] 
  ([col_1], [col_2], [col_3]) 
  VALUES 
  ('[value_1]', '[value_2]', [value_3]);`,commentExplanation:"Insert a complete new row. Ensure the number and order of columns match the values. Omit columns that auto-generate (like primary keys).",id:"sql-insert-full"}),e.jsx(t,{heading:"INSERT - Partial Columns",snippetCode:`INSERT INTO [table_name] ([name], [status]) 
  VALUES ('New Item', 'PENDING');`,commentExplanation:"Insert a new row, relying on the database to use default values for any columns not explicitly listed.",id:"sql-insert-partial"}),e.jsx(a,{heading:"UPDATE"}),e.jsx(t,{heading:"UPDATE - Single Column",snippetCode:`UPDATE [table_name] 
  SET [status_column] = 'ARCHIVED' 
  WHERE [id_column] = [record_id];`,commentExplanation:"CRITICAL: Update specific column values for rows meeting a criteria. The WHERE clause is essential to avoid updating the entire table.",id:"sql-update-single"}),e.jsx(t,{heading:"UPDATE - Multiple Columns",snippetCode:`UPDATE [employees] 
  SET [department] = 'HR', 
  [salary] = [salary] * 1.05 
  WHERE [hire_date] < '2020-01-01';`,commentExplanation:"Update multiple fields simultaneously. The update expression can be based on the column's current value (e.g., salary increase).",id:"sql-update-multiple"}),e.jsx(a,{heading:"DELETE"}),e.jsx(t,{heading:"DELETE - Filtered Rows",snippetCode:`DELETE FROM [table_name] 
  WHERE [created_at] < NOW() - INTERVAL '1 year';`,commentExplanation:"DANGEROUS: Delete one or more rows. Use a restrictive WHERE clause to avoid deleting all data! Test SELECT first.",id:"sql-delete-where"}),e.jsx(t,{heading:"DELETE - All Rows (TRUNCATE)",snippetCode:"TRUNCATE TABLE [table_name];",commentExplanation:"Immediately removes ALL rows from a table. This operation is generally faster and often cannot be rolled back (unlike DELETE without a WHERE clause).",id:"sql-truncate"})]})}const l=n.memo(s);export{l as default};
