-- PHASE V - PROCEDURE 01
-- Register a collision using the confirmed COLLISION table columns.
-- Run as SHEMA_ADMIN in the correct PDB.

CREATE OR REPLACE PROCEDURE PRC_REGISTER_COLLISION (
    p_collision_index       IN COLLISION.COLLISION_INDEX%TYPE,
    p_collision_year       IN COLLISION.COLLISION_YEAR%TYPE,
    p_collision_ref_no     IN COLLISION.COLLISION_REF_NO%TYPE,
    p_collision_date       IN COLLISION.COLLISION_DATE%TYPE,
    p_collision_severity   IN COLLISION.COLLISION_SEVERITY%TYPE,
    p_number_of_vehicles   IN COLLISION.NUMBER_OF_VEHICLES%TYPE,
    p_number_of_casualties IN COLLISION.NUMBER_OF_CASUALTIES%TYPE
)
AS
BEGIN
    IF p_collision_index IS NULL THEN
        RAISE_APPLICATION_ERROR(-20001, 'COLLISION_INDEX cannot be NULL.');
    END IF;

    INSERT INTO COLLISION (
        COLLISION_INDEX,
        COLLISION_YEAR,
        COLLISION_REF_NO,
        COLLISION_DATE,
        COLLISION_SEVERITY,
        NUMBER_OF_VEHICLES,
        NUMBER_OF_CASUALTIES
    )
    VALUES (
        p_collision_index,
        p_collision_year,
        p_collision_ref_no,
        p_collision_date,
        p_collision_severity,
        p_number_of_vehicles,
        p_number_of_casualties
    );

    DBMS_OUTPUT.PUT_LINE('Collision registered: ' || p_collision_index);
EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        RAISE_APPLICATION_ERROR(-20002, 'A collision with this key already exists.');
END;
/
