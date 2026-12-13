-- PHASE V - FUNCTION 04
-- Recreates the average casualty age function.
-- If your existing function has a different signature, keep your existing version
-- and use the verification script instead of running this file.

CREATE OR REPLACE FUNCTION FN_GET_AVG_CASUALTY_AGE
RETURN NUMBER
AS
    v_average_age NUMBER;
BEGIN
    SELECT ROUND(AVG(AGE_OF_CASUALTY), 2)
      INTO v_average_age
      FROM CASUALTY
     WHERE AGE_OF_CASUALTY IS NOT NULL;

    RETURN v_average_age;
END;
/
