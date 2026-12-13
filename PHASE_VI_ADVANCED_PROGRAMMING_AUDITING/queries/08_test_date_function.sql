-- PHASE VI - TEST DATE FUNCTION
-- Weekday test should return 1. Weekend test should return 0 unless in HOLIDAYS.
-- Holiday test should return 1 if that date exists in HOLIDAYS.

SELECT DATE '2026-12-14' AS TEST_DATE,
       TO_CHAR(DATE '2026-12-14', 'DAY',
               'NLS_DATE_LANGUAGE=ENGLISH') AS DAY_NAME,
       FN_IS_DML_FORBIDDEN(DATE '2026-12-14') AS FORBIDDEN
FROM DUAL;

SELECT DATE '2026-12-19' AS TEST_DATE,
       TO_CHAR(DATE '2026-12-19', 'DAY',
               'NLS_DATE_LANGUAGE=ENGLISH') AS DAY_NAME,
       FN_IS_DML_FORBIDDEN(DATE '2026-12-19') AS FORBIDDEN
FROM DUAL;

-- For a holiday test, first insert a verified date into HOLIDAYS,
-- then call FN_IS_DML_FORBIDDEN with exactly that date.
