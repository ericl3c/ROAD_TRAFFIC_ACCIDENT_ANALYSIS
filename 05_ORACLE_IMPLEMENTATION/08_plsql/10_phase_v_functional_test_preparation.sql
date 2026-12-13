-- ============================================================
-- ROAD TRAFFIC ACCIDENT ANALYSIS
-- PHASE V - FUNCTIONAL TEST PREPARATION
-- File: 10_phase_v_functional_test_preparation.sql
-- Run as SHEMA_ADMIN in B_20252SEN321_ERIC_ROADACC_DB
-- Purpose: Inspect required columns and PL/SQL parameters
--          before performing safe functional tests.
-- ============================================================

SET PAGESIZE 100
SET LINESIZE 220
SET SERVEROUTPUT ON
SET FEEDBACK ON
SET VERIFY OFF

PROMPT
PROMPT ============================================================
PROMPT 1. REQUIRED COLLISION TABLE COLUMNS
PROMPT ============================================================

SELECT
    COLUMN_ID,
    COLUMN_NAME,
    DATA_TYPE,
    DATA_LENGTH,
    NULLABLE,
    DATA_DEFAULT
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'COLLISION'
  AND NULLABLE = 'N'
ORDER BY COLUMN_ID;

PROMPT
PROMPT ============================================================
PROMPT 2. FN_GET_COLLISION_COUNT PARAMETERS
PROMPT ============================================================

SELECT
    OBJECT_NAME,
    ARGUMENT_NAME,
    POSITION,
    DATA_TYPE,
    IN_OUT
FROM USER_ARGUMENTS
WHERE OBJECT_NAME = 'FN_GET_COLLISION_COUNT'
ORDER BY POSITION;

PROMPT
PROMPT ============================================================
PROMPT 3. PHASE V PROCEDURE PARAMETERS
PROMPT ============================================================

SELECT
    OBJECT_NAME,
    ARGUMENT_NAME,
    POSITION,
    DATA_TYPE,
    IN_OUT
FROM USER_ARGUMENTS
WHERE OBJECT_NAME IN (
    'PRC_REGISTER_COLLISION',
    'PRC_UPDATE_COLLISION',
    'PRC_DELETE_COLLISION',
    'PRC_COLLISION_REPORT'
)
ORDER BY OBJECT_NAME, POSITION;

PROMPT
PROMPT ============================================================
PROMPT 4. PHASE V OBJECT STATUS
PROMPT ============================================================

SELECT
    OBJECT_NAME,
    OBJECT_TYPE,
    STATUS
FROM USER_OBJECTS
WHERE OBJECT_TYPE IN ('FUNCTION', 'PROCEDURE')
  AND OBJECT_NAME IN (
      'FN_GET_AVG_CASUALTY_AGE',
      'FN_GET_COLLISION_COUNT',
      'PRC_REGISTER_COLLISION',
      'PRC_UPDATE_COLLISION',
      'PRC_DELETE_COLLISION',
      'PRC_COLLISION_REPORT'
  )
ORDER BY OBJECT_TYPE, OBJECT_NAME;

PROMPT
PROMPT ============================================================
PROMPT 5. PHASE V COMPILATION ERRORS
PROMPT ============================================================

SELECT
    NAME,
    TYPE,
    LINE,
    POSITION,
    TEXT
FROM USER_ERRORS
WHERE NAME IN (
    'FN_GET_AVG_CASUALTY_AGE',
    'FN_GET_COLLISION_COUNT',
    'PRC_REGISTER_COLLISION',
    'PRC_UPDATE_COLLISION',
    'PRC_DELETE_COLLISION',
    'PRC_COLLISION_REPORT'
)
ORDER BY NAME, SEQUENCE;

PROMPT
PROMPT ============================================================
PROMPT PHASE V FUNCTIONAL TEST PREPARATION FINISHED
PROMPT Send the query results for review before running test DML.
PROMPT ============================================================

-- IMPORTANT:
-- This script only reads metadata. It does not INSERT, UPDATE,
-- or DELETE any project records.
