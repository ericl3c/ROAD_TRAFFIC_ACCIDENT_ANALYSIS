
/*
=========================================================
PROJECT: ROAD_TRAFFIC_ACCIDENT_ANALYSIS
PHASE: III - DATABASE (PDB) CREATION
FILE: 01_create_pdb.sql

STUDENT NAME: SHEMA ERIC
STUDENT ID: 20252SEN321
GROUP: B

ORACLE VERSION: 19c
PDB NAME: B_20252SEN321_ERIC_ROADACC_DB

DESCRIPTION:
This script verifies the creation and open status
of the project Pluggable Database.

NOTE:
The PDB has already been created.
Do not execute CREATE PLUGGABLE DATABASE again.
=========================================================
*/

-- 1. Display the current container
SHOW CON_NAME;

-- 2. Verify that the project PDB exists
SELECT
    NAME,
    OPEN_MODE
FROM V$PDBS
WHERE NAME = 'B_20252SEN321_ERIC_ROADACC_DB';

-- 3. Verify the PDB is open
SELECT
    NAME,
    OPEN_MODE,
    RESTRICTED
FROM V$PDBS
WHERE NAME = 'B_20252SEN321_ERIC_ROADACC_DB';
