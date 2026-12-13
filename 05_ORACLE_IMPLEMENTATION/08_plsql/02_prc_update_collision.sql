-- PHASE V - PROCEDURE 02
-- Update selected collision details. NULL parameters leave existing values unchanged.

CREATE OR REPLACE PROCEDURE PRC_UPDATE_COLLISION (
    p_collision_index       IN COLLISION.COLLISION_INDEX%TYPE,
    p_collision_severity   IN COLLISION.COLLISION_SEVERITY%TYPE DEFAULT NULL,
    p_number_of_vehicles   IN COLLISION.NUMBER_OF_VEHICLES%TYPE DEFAULT NULL,
    p_number_of_casualties IN COLLISION.NUMBER_OF_CASUALTIES%TYPE DEFAULT NULL
)
AS
BEGIN
    UPDATE COLLISION
       SET COLLISION_SEVERITY =
               NVL(p_collision_severity, COLLISION_SEVERITY),
           NUMBER_OF_VEHICLES =
               NVL(p_number_of_vehicles, NUMBER_OF_VEHICLES),
           NUMBER_OF_CASUALTIES =
               NVL(p_number_of_casualties, NUMBER_OF_CASUALTIES)
     WHERE COLLISION_INDEX = p_collision_index;

    IF SQL%ROWCOUNT = 0 THEN
        RAISE_APPLICATION_ERROR(-20003, 'Collision not found: ' || p_collision_index);
    END IF;

    DBMS_OUTPUT.PUT_LINE('Collision updated: ' || p_collision_index);
END;
/
