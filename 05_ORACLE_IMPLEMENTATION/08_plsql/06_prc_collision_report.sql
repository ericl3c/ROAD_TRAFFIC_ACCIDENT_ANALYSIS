-- PHASE V - PROCEDURE 06
-- Print a summary of collision counts by year and severity.

CREATE OR REPLACE PROCEDURE PRC_COLLISION_REPORT (
    p_collision_year IN COLLISION.COLLISION_YEAR%TYPE DEFAULT NULL
)
AS
BEGIN
    DBMS_OUTPUT.PUT_LINE('COLLISION SUMMARY REPORT');
    DBMS_OUTPUT.PUT_LINE('Year filter: ' ||
        CASE WHEN p_collision_year IS NULL THEN 'ALL YEARS'
             ELSE TO_CHAR(p_collision_year) END);

    FOR r IN (
        SELECT COLLISION_YEAR,
               COLLISION_SEVERITY,
               COUNT(*) AS TOTAL_COLLISIONS
          FROM COLLISION
         WHERE p_collision_year IS NULL
            OR COLLISION_YEAR = p_collision_year
         GROUP BY COLLISION_YEAR, COLLISION_SEVERITY
         ORDER BY COLLISION_YEAR, COLLISION_SEVERITY
    )
    LOOP
        DBMS_OUTPUT.PUT_LINE(
            'Year=' || r.COLLISION_YEAR ||
            ', Severity=' || NVL(TO_CHAR(r.COLLISION_SEVERITY), 'N/A') ||
            ', Total=' || r.TOTAL_COLLISIONS
        );
    END LOOP;
END;
/
