-- PHASE VI - SECURITY / LEAST PRIVILEGE TEMPLATE
-- Run only as an authorized DBA after confirming the intended application user.
-- Do not create users or grant privileges without lecturer/DBA approval.
--
-- Example role:
-- CREATE ROLE RTA_READ_ONLY;
-- GRANT CREATE SESSION TO RTA_READ_ONLY;
-- GRANT SELECT ON SHEMA_ADMIN.COLLISION TO RTA_READ_ONLY;
-- GRANT SELECT ON SHEMA_ADMIN.VEHICLE TO RTA_READ_ONLY;
-- GRANT SELECT ON SHEMA_ADMIN.CASUALTY TO RTA_READ_ONLY;
-- GRANT RTA_READ_ONLY TO <approved_username>;
--
-- To inspect current grants:
SELECT GRANTEE, TABLE_NAME, PRIVILEGE
FROM USER_TAB_PRIVS
WHERE TABLE_NAME IN ('COLLISION', 'VEHICLE', 'CASUALTY',
                     'HOLIDAYS', 'AUDIT_LOG')
ORDER BY TABLE_NAME, GRANTEE, PRIVILEGE;
--
-- Security principles:
-- 1. Give each user only the privileges required for their job.
-- 2. Avoid granting DBA to ordinary application users.
-- 3. Use bind variables for values in SQL.
-- 4. Validate inputs and avoid concatenating user input into SQL text.
