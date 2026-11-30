
/*
=========================================================
PROJECT: ROAD_TRAFFIC_ACCIDENT_ANALYSIS
PHASE: III - DATABASE (PDB) CREATION
FILE: 05_verify.sql

STUDENT NAME: SHEMA ERIC
STUDENT ID: 20252SEN321
GROUP: B

ORACLE VERSION: 19c

PDB: B_20252SEN321_ERIC_ROADACC_DB
ADMIN USER: SHEMA_ADMIN

DESCRIPTION:
Final verification of the project PDB, administrator,
tablespaces, storage configurations and archive logging.
=========================================================
*/

-- =========================================
-- 1. VERIFY PROJECT PDB
-- Run as SYSDBA from CDB$ROOT
-- =========================================

SHOW CON_NAME;

SELECT

    NAME,
    OPEN_MODE,
    RESTRICTED
FROM V$PDBS
WHERE NAME = 'B_20252SEN321_ERIC_ROADACC_DB';


-- =========================================
-- 2. SWITCH TO PROJECT PDB
-- =========================================

ALTER SESSION SET CONTAINER =
B_20252SEN321_ERIC_ROADACC_DB;

SHOW CON_NAME;


-- =========================================
-- 3. VERIFY ADMINISTRATOR
-- =========================================

SELECT
    USERNAME,
    ACCOUNT_STATUS,
    DEFAULT_TABLESPACE,
    TEMPORARY_TABLESPACE
FROM DBA_USERS
WHERE USERNAME = 'SHEMA_ADMIN';


-- =========================================
-- 4. VERIFY TABLESPACES
-- =========================================

SELECT
    TABLESPACE_NAME,
    CONTENTS,
    STATUS
FROM DBA_TABLESPACES
WHERE TABLESPACE_NAME IN
('RTA_DATA', 'RTA_IDX', 'RTA_TEMP')
ORDER BY TABLESPACE_NAME;


-- =========================================
-- 5. VERIFY DATA AND INDEX TABLESPACES
-- =========================================

SELECT
    D.TABLESPACE_NAME,
    ROUND(D.BYTES / 1024 / 1024, 2) AS SIZE_MB,
    D.AUTOEXTENSIBLE,
    ROUND(D.INCREMENT_BY * T.BLOCK_SIZE /
          1024 / 1024, 2) AS NEXT_MB,
    ROUND(D.MAXBYTES / 1024 / 1024, 2) AS MAX_SIZE_MB
FROM DBA_DATA_FILES D
JOIN DBA_TABLESPACES T
ON D.TABLESPACE_NAME = T.TABLESPACE_NAME
WHERE D.TABLESPACE_NAME IN ('RTA_DATA', 'RTA_IDX')
ORDER BY D.TABLESPACE_NAME;


-- =========================================
-- 6. VERIFY TEMPORARY TABLESPACE
-- =========================================

SELECT
    TABLESPACE_NAME,
    ROUND(BYTES / 1024 / 1024, 2) AS SIZE_MB,
    AUTOEXTENSIBLE,
    ROUND(INCREMENT_BY * BLOCK_SIZE /
          1024 / 1024, 2) AS NEXT_MB,
    ROUND(MAXBYTES / 1024 / 1024, 2) AS MAX_SIZE_MB
FROM DBA_TEMP_FILES
WHERE TABLESPACE_NAME = 'RTA_TEMP';


-- =========================================
-- 7. VERIFY ADMINISTRATOR QUOTAS
-- =========================================

SELECT
    USERNAME,
    TABLESPACE_NAME,
    MAX_BYTES
FROM DBA_TS_QUOTAS
WHERE USERNAME = 'SHEMA_ADMIN'
ORDER BY TABLESPACE_NAME;


-- =========================================
-- 8. VERIFY ADMINISTRATOR DBA ROLE
-- =========================================

SELECT
    GRANTEE,
    GRANTED_ROLE
FROM DBA_ROLE_PRIVS
WHERE GRANTEE = 'SHEMA_ADMIN'
AND GRANTED_ROLE = 'DBA';


-- =========================================
-- 9. VERIFY ARCHIVE LOG MODE
-- Run this section from CDB$ROOT
-- Switch back to root before executing.
-- =========================================

ALTER SESSION SET CONTAINER = CDB$ROOT;

SELECT
    NAME,
    LOG_MODE
FROM V$DATABASE;

ARCHIVE LOG LIST;


-- =========================================
-- END OF PHASE III VERIFICATION
-- =========================================
