-- PHASE V - PROCEDURE 03
-- Safe delete: refuses to delete a collision while VEHICLE or CASUALTY rows refer to it.
-- This protects related records and referential integrity.

CREATE OR REPLACE PROCEDURE PRC_DELETE_COLLISION (
    p_collision_index IN COLLISION.COLLISION_INDEX%TYPE
)
AS
    v_vehicle_count  NUMBER;
    v_casualty_count NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_vehicle_count
      FROM VEHICLE
     WHERE COLLISION_INDEX = p_collision_index;

    SELECT COUNT(*) INTO v_casualty_count
      FROM CASUALTY
     WHERE COLLISION_INDEX = p_collision_index;

    IF v_vehicle_count > 0 OR v_casualty_count > 0 THEN
        RAISE_APPLICATION_ERROR(
            -20004,
            'Delete blocked: related vehicle/casualty records exist.'
        );
    END IF;

    DELETE FROM COLLISION
     WHERE COLLISION_INDEX = p_collision_index;

    IF SQL%ROWCOUNT = 0 THEN
        RAISE_APPLICATION_ERROR(-20005, 'Collision not found: ' || p_collision_index);
    END IF;

    DBMS_OUTPUT.PUT_LINE('Collision deleted: ' || p_collision_index);
END;
/
