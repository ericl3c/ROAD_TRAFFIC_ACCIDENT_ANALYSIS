
/*
=========================================================
PROJECT: ROAD_TRAFFIC_ACCIDENT_ANALYSIS
PHASE: III - DATABASE (PDB) CREATION
FILE: 02_create_user.sql

STUDENT NAME: SHEMA ERIC
STUDENT ID: 20252SEN321
GROUP: B

PDB: B_20252SEN321_ERIC_ROADACC_DB
ADMIN USER: SHEMA_ADMIN

DESCRIPTION:
Creates the project administrator and grants DBA
privileges inside the project PDB.

NOTE:
The administrator has already been created.
Do not execute CREATE USER again if it exists.
=========================================================
*/

-- 1. Switch to the project PDB
ALTER SESSION SET CONTAINER =
B_20252SEN321_ERIC_ROADACC_DB;

-- 2. Create administrator (only if not already created)
-- Lab password convention: first name.
-- CREATE USER SHEMA_ADMIN IDENTIFIED BY "Shema";

-- 3. Grant DBA privileges
GRANT DBA TO SHEMA_ADMIN;

-- 4. Verify administrator account
SELECT
    USERNAME,
    ACCOUNT_STATUS,
    DEFAULT_TABLESPACE,
    TEMPORARY_TABLESPACE
FROM DBA_USERS
WHERE USERNAME = 'SHEMA_ADMIN';

-- 5. Verify granted roles
SELECT
    GRANTEE,
    GRANTED_ROLE
FROM DBA_ROLE_PRIVS
WHERE GRANTEE = 'SHEMA_ADMIN';
