
/*
=========================================================
PROJECT: ROAD_TRAFFIC_ACCIDENT_ANALYSIS
PHASE: III - DATABASE (PDB) CREATION
FILE: 03_tablespaces.sql

STUDENT NAME: SHEMA ERIC
STUDENT ID: 20252SEN321
GROUP: B

PDB: B_20252SEN321_ERIC_ROADACC_DB

TABLESPACES:
1. RTA_DATA - 100 MB, MAXSIZE 1 GB
2. RTA_IDX  - 50 MB, MAXSIZE 500 MB
3. RTA_TEMP - 50 MB, MAXSIZE 500 MB

DESCRIPTION:
Documents the project tablespaces and configures
the administrator's default and temporary tablespaces.
=========================================================
*/

-- 1. Switch to the project PDB
ALTER SESSION SET CONTAINER =
B_20252SEN321_ERIC_ROADACC_DB;

-- 2. Existing data tablespace
-- RTA_DATA was already created and verified.
-- Initial size: 100 MB
-- Autoextend: ON
-- Maximum size: 1024 MB

-- 3. Index tablespace
-- RTA_IDX was successfully created.
-- Initial size: 50 MB
-- Autoextend: ON NEXT 10 MB MAXSIZE 500 MB

-- 4. Temporary tablespace
-- RTA_TEMP was successfully created.
-- Initial size: 50 MB
-- Autoextend: ON NEXT 10 MB MAXSIZE 500 MB

-- 5. Configure administrator default tablespaces
ALTER USER SHEMA_ADMIN
DEFAULT TABLESPACE RTA_DATA
TEMPORARY TABLESPACE RTA_TEMP;

-- 6. Unlimited quota on data tablespace
ALTER USER SHEMA_ADMIN
QUOTA UNLIMITED ON RTA_DATA;

-- 7. Unlimited quota on index tablespace
ALTER USER SHEMA_ADMIN
QUOTA UNLIMITED ON RTA_IDX;

-- 8. Verify tablespace information
SELECT
    TABLESPACE_NAME,
    CONTENTS,
    STATUS
FROM DBA_TABLESPACES
WHERE TABLESPACE_NAME IN
('RTA_DATA', 'RTA_IDX', 'RTA_TEMP')
ORDER BY TABLESPACE_NAME;

-- 9. Verify datafile sizes and autoextend
SELECT
    D.TABLESPACE_NAME,
    D.FILE_NAME,
    ROUND(D.BYTES / 1024 / 1024, 2) AS SIZE_MB,
    D.AUTOEXTENSIBLE,
    ROUND(D.MAXBYTES / 1024 / 1024, 2) AS MAX_SIZE_MB,
    ROUND(D.INCREMENT_BY * T.BLOCK_SIZE /
          1024 / 1024, 2) AS NEXT_MB
FROM DBA_DATA_FILES D
JOIN DBA_TABLESPACES T
ON D.TABLESPACE_NAME = T.TABLESPACE_NAME
WHERE D.TABLESPACE_NAME IN ('RTA_DATA', 'RTA_IDX');

-- 10. Verify temporary tablespace
SELECT
    TABLESPACE_NAME,
    FILE_NAME,
    ROUND(BYTES / 1024 / 1024, 2) AS SIZE_MB,
    AUTOEXTENSIBLE,
    ROUND(MAXBYTES / 1024 / 1024, 2) AS MAX_SIZE_MB,
    ROUND(INCREMENT_BY * BLOCK_SIZE /
          1024 / 1024, 2) AS NEXT_MB
FROM DBA_TEMP_FILES
WHERE TABLESPACE_NAME = 'RTA_TEMP';

-- 11. Verify administrator configuration
SELECT
    USERNAME,
    DEFAULT_TABLESPACE,
    TEMPORARY_TABLESPACE
FROM DBA_USERS
WHERE USERNAME = 'SHEMA_ADMIN';

-- 12. Verify administrator quotas
SELECT
    USERNAME,
    TABLESPACE_NAME,
    MAX_BYTES
FROM DBA_TS_QUOTAS
WHERE USERNAME = 'SHEMA_ADMIN'
ORDER BY TABLESPACE_NAME;
