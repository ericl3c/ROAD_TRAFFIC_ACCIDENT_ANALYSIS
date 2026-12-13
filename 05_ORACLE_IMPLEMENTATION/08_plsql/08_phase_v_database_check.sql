
-- PHASE V DATABASE CHECK
-- Run as SHEMA_ADMIN

SET PAGESIZE 100
SET LINESIZE 200

-- 1. Check all main table columns
SELECT table_name,
       column_id,
       column_name,
       data_type,
       nullable
FROM user_tab_columns
WHERE table_name IN (
    'COLLISION',
    'VEHICLE',
    'CASUALTY'
)
ORDER BY table_name, column_id;

-- 2. Check existing PL/SQL objects
SELECT object_name,
       object_type,
       status
FROM user_objects
WHERE object_type IN (
    'PROCEDURE',
    'FUNCTION',
    'PACKAGE',
    'TRIGGER'
)
ORDER BY object_type, object_name;

-- 3. Check invalid objects
SELECT object_name, object_type, status
FROM user_objects
WHERE status = 'INVALID';
