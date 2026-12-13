-- PHASE VI - STEP 5: COMPOUND TRIGGER FOR COLLISION
-- Student: Shema Eric | ID: 20252SEN321 | Group: B
-- Project: ROAD_TRAFFIC_ACCIDENT_ANALYSIS
-- One compound trigger protects INSERT, UPDATE and DELETE.

CREATE OR REPLACE TRIGGER TRG_COLLISION_DML_RULE
FOR INSERT OR UPDATE OR DELETE ON COLLISION
COMPOUND TRIGGER

    BEFORE STATEMENT IS
        V_OPERATION VARCHAR2(10);
    BEGIN
        IF INSERTING THEN
            V_OPERATION := 'INSERT';
        ELSIF UPDATING THEN
            V_OPERATION := 'UPDATE';
        ELSE
            V_OPERATION := 'DELETE';
        END IF;

        IF FN_IS_DML_FORBIDDEN(SYSDATE) = 1 THEN
            PRC_WRITE_AUDIT('COLLISION', V_OPERATION, 'DENIED',
                'DML blocked by weekday/public-holiday rule');
            RAISE_APPLICATION_ERROR(-20063,
                'DML denied on COLLISION: operations are not allowed today.');
        ELSE
            PRC_WRITE_AUDIT('COLLISION', V_OPERATION, 'ALLOWED',
                'Date rule permits this operation');
        END IF;
    END BEFORE STATEMENT;

END TRG_COLLISION_DML_RULE;
/
SHOW ERRORS TRIGGER TRG_COLLISION_DML_RULE;
