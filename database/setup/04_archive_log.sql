
/*
=========================================================
PROJECT: ROAD_TRAFFIC_ACCIDENT_ANALYSIS
PHASE: III - DATABASE (PDB) CREATION
FILE: 04_archive_log.sql

STUDENT NAME: SHEMA ERIC
STUDENT ID: 20252SEN321
GROUP: B

ORACLE VERSION: 19c
PDB: B_20252SEN321_ERIC_ROADACC_DB

DESCRIPTION:
Checks the current ARCHIVELOG mode and documents
the procedure for enabling ARCHIVELOG on a local CDB.
=========================================================
*/

-- IMPORTANT:
-- ARCHIVELOG is configured at the CDB level.
-- It cannot be enabled for only one PDB.
-- All PDBs share the redo log infrastructure of their CDB.
-- Changing this mode requires restarting the CDB.

-- 1. Connect as SYSDBA to the CDB ROOT.
-- Run this query from CDB$ROOT.

SHOW CON_NAME;

-- 2. Check current archive log mode.

SELECT
    NAME,
    LOG_MODE
FROM V$DATABASE;

-- 3. Check archive destination.

ARCHIVE LOG LIST;

-- 4. LOCAL INSTALLATION ONLY:
-- The following commands document how to enable
-- ARCHIVELOG mode on your own local Oracle database.
--
-- Do NOT execute these commands on a shared lab server.
--
-- Connect as SYSDBA in SQL*Plus.
--
-- SHUTDOWN IMMEDIATE;
-- STARTUP MOUNT;
-- ALTER DATABASE ARCHIVELOG;
-- ALTER DATABASE OPEN;
--
-- 5. Verify the archive log mode again.

SELECT
    NAME,
    LOG_MODE
FROM V$DATABASE;

-- Expected LOG_MODE after enabling:
-- ARCHIVELOG
