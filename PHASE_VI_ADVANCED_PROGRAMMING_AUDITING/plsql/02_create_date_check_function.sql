-- PHASE VI - STEP 2: DATE RULE FUNCTION
-- Student: Shema Eric | ID: 20252SEN321 | Group: B
-- Returns 1 when DML is forbidden; returns 0 when allowed.
-- Rule implemented: Monday-Friday forbidden; Saturday/Sunday allowed;
-- any date in HOLIDAYS forbidden.

CREATE OR REPLACE FUNCTION FN_IS_DML_FORBIDDEN (
    P_CHECK_DATE IN DATE DEFAULT SYSDATE
) RETURN NUMBER
AUTHID DEFINER
AS
    V_DAY VARCHAR2(3);
    V_HOLIDAY_COUNT NUMBER;
BEGIN
    V_DAY := UPPER(TO_CHAR(TRUNC(P_CHECK_DATE), 'DY',
                           'NLS_DATE_LANGUAGE=ENGLISH'));

    IF V_DAY IN ('MON', 'TUE', 'WED', 'THU', 'FRI') THEN
        RETURN 1;
    END IF;

    SELECT COUNT(*)
      INTO V_HOLIDAY_COUNT
      FROM HOLIDAYS
     WHERE TRUNC(HOLIDAY_DATE) = TRUNC(P_CHECK_DATE);

    IF V_HOLIDAY_COUNT > 0 THEN
        RETURN 1;
    END IF;

    RETURN 0;
END;
/
SHOW ERRORS FUNCTION FN_IS_DML_FORBIDDEN;
