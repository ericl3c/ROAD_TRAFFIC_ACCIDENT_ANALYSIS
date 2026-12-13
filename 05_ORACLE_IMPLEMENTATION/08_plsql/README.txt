ROAD_TRAFFIC_ACCIDENT_ANALYSIS - PHASE V PLSQL PACKAGE
======================================================

DATABASE CONTEXT
----------------
Expected schema: SHEMA_ADMIN
Expected PDB service: B_20252SEN321_ERIC_ROADACC_DB
Main tables confirmed by the user: COLLISION, VEHICLE, CASUALTY.

IMPORTANT
---------
This package contains SQL scripts. It cannot connect to or run against your
Windows Oracle database automatically. Run the scripts in Oracle SQL Developer.

Before running:
1. Connect as SHEMA_ADMIN to the correct PDB.
2. Confirm the connection service is B_20252SEN321_ERIC_ROADACC_DB.
3. Save/extract this folder to a location you can find.
4. In SQL Developer, open each .sql file and press F5 (Run Script).
5. Enable View > DBMS Output and click the green + to enable output for your connection.

RECOMMENDED EXECUTION ORDER
---------------------------
1. 01_prc_register_collision.sql
2. 02_prc_update_collision.sql
3. 03_prc_delete_collision.sql
4. 06_prc_collision_report.sql
5. 09_verify_phase_v.sql
6. 07_test_phase_v.sql

EXISTING FUNCTIONS
------------------
The user already reported FN_GET_COLLISION_COUNT as VALID and
FN_GET_AVG_CASUALTY_AGE as compiled/tested previously.
05_fn_get_collision_count.sql only inspects the existing function signature.
04_fn_get_avg_casualty_age.sql is provided as a reference/recreation script;
do not run it if you want to preserve the exact already-tested definition.

MASTER SCRIPT
-------------
08_run_all.sql runs the four procedures and verifies objects. It assumes
SQL Developer's script working directory is this PLSQL folder. If @file
commands cannot locate the files, run each script individually in the order
above. Do not run both the master script and individual scripts unnecessarily.

TESTING SAFETY
--------------
The delete procedure checks VEHICLE and CASUALTY first and refuses to delete
a collision that has related records. Do not test delete on real project data.
The register procedure inserts a new row; do not test it with a real collision
key. For a safe test, use a clearly artificial test key only after checking
the required constraints and then ROLLBACK the test transaction.

REGISTER PROCEDURE PARAMETERS
------------------------------
PRC_REGISTER_COLLISION(
  p_collision_index,
  p_collision_year,
  p_collision_ref_no,
  p_collision_date,
  p_collision_severity,
  p_number_of_vehicles,
  p_number_of_casualties
)

UPDATE PROCEDURE PARAMETERS
---------------------------
PRC_UPDATE_COLLISION(
  p_collision_index,
  p_collision_severity,
  p_number_of_vehicles,
  p_number_of_casualties
)

REPORT PROCEDURE
----------------
PRC_COLLISION_REPORT;          -- all years
PRC_COLLISION_REPORT(2025);    -- one year

EVIDENCE SCREENSHOTS
--------------------
Save screenshots in the screenshots folder:
PHASE_V_01_PROCEDURE_COMPILE.png
PHASE_V_02_FUNCTION_TEST.png
PHASE_V_03_COLLISION_REPORT.png
PHASE_V_04_OBJECT_STATUS.png

If any object is INVALID, run:
SHOW ERRORS PROCEDURE object_name;
or query USER_ERRORS for the object name.
