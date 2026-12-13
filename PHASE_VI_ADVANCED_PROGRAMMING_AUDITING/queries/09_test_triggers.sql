-- PHASE VI - SAFE TRIGGER TEST GUIDE
-- IMPORTANT: Do not test by changing or deleting real project records.
-- On a weekday, the trigger should reject DML. On a non-holiday weekend,
-- it should permit DML. The rule checks the actual SYSDATE of the database server.
--
-- 1) Check today's rule:
SELECT SYSDATE AS DATABASE_DATE,
       FN_IS_DML_FORBIDDEN(SYSDATE) AS DML_FORBIDDEN
FROM DUAL;
--
-- 2) To test the weekday denial, run a controlled statement against a dedicated
--    test table or a test schema. Do not use production project rows.
-- 3) To test weekend permission, repeat on a Saturday/Sunday that is not in HOLIDAYS.
-- 4) For each attempt, verify AUDIT_LOG.
--
-- Since the triggers protect all three project tables, do not use actual
-- COLLISION/VEHICLE/CASUALTY data for destructive tests.
