-- PHASE VI - SQL INJECTION SAFETY DEMONSTRATION
-- Never concatenate untrusted input into dynamic SQL.
-- SAFE example: bind variables.

VARIABLE p_year NUMBER;
EXEC :p_year := 2025;

SELECT COUNT(*) AS COLLISION_COUNT
FROM COLLISION
WHERE COLLISION_YEAR = :p_year;

-- Explanation for report:
-- The value is passed as data, not executable SQL. A malicious string cannot
-- change the structure of this SELECT statement when supplied through a bind.
--
-- Do not run destructive injection strings against project tables.
