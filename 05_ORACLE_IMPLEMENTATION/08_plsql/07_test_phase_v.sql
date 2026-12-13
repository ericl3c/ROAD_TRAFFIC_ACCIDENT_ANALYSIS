-- PHASE V - TESTS
-- Run after creating the procedures/functions.
-- In SQL Developer, enable DBMS Output for this connection.

SET SERVEROUTPUT ON;

-- Test 1: existing count function (signature may have parameters).
-- Inspect USER_ARGUMENTS first. If it takes no parameters, run:
-- SELECT FN_GET_COLLISION_COUNT() AS TOTAL_COLLISIONS FROM DUAL;

-- Test 2: average casualty age function (no parameters).
SELECT FN_GET_AVG_CASUALTY_AGE() AS AVG_CASUALTY_AGE
  FROM DUAL;

-- Test 3: run report for all years.
BEGIN
    PRC_COLLISION_REPORT;
END;
/

-- Test 4: run report for one year (example uses the latest year in the table).
DECLARE
    v_year NUMBER;
BEGIN
    SELECT MAX(COLLISION_YEAR) INTO v_year FROM COLLISION;
    PRC_COLLISION_REPORT(v_year);
END;
/

-- Test 5: confirm object compilation status.
SELECT OBJECT_NAME, OBJECT_TYPE, STATUS
  FROM USER_OBJECTS
 WHERE OBJECT_NAME IN (
       'PRC_REGISTER_COLLISION',
       'PRC_UPDATE_COLLISION',
       'PRC_DELETE_COLLISION',
       'PRC_COLLISION_REPORT',
       'FN_GET_AVG_CASUALTY_AGE',
       'FN_GET_COLLISION_COUNT'
 )
 ORDER BY OBJECT_TYPE, OBJECT_NAME;

-- Show compilation errors, if any.
SELECT NAME, TYPE, LINE, POSITION, TEXT
  FROM USER_ERRORS
 WHERE NAME IN (
       'PRC_REGISTER_COLLISION',
       'PRC_UPDATE_COLLISION',
       'PRC_DELETE_COLLISION',
       'PRC_COLLISION_REPORT',
       'FN_GET_AVG_CASUALTY_AGE'
 )
 ORDER BY NAME, SEQUENCE;
