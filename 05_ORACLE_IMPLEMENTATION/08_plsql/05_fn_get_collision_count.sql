-- PHASE V - FUNCTION 05
-- Your FN_GET_COLLISION_COUNT already exists and was reported VALID.
-- Do not replace it until you inspect its current signature.
-- This file verifies the existing function object.

SELECT OBJECT_NAME, OBJECT_TYPE, STATUS
  FROM USER_OBJECTS
 WHERE OBJECT_NAME = 'FN_GET_COLLISION_COUNT'
   AND OBJECT_TYPE = 'FUNCTION';

-- Inspect its parameters:
SELECT ARGUMENT_NAME, POSITION, DATA_TYPE, IN_OUT
  FROM USER_ARGUMENTS
 WHERE OBJECT_NAME = 'FN_GET_COLLISION_COUNT'
 ORDER BY SEQUENCE;
