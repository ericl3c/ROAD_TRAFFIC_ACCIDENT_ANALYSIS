-- MASTER SCRIPT - RUN FROM SQL DEVELOPER USING F5 (RUN SCRIPT)
-- Ensure the worksheet's current working directory is this PLSQL folder,
-- or edit the paths below to the full folder path.
-- Do not run the optional average-age replacement if you want to preserve
-- the exact function you already tested; comment out its @ line.

SET SERVEROUTPUT ON;
SET ECHO ON;
SET DEFINE OFF;

PROMPT === PHASE V: REGISTER COLLISION PROCEDURE ===
@01_prc_register_collision.sql

PROMPT === PHASE V: UPDATE COLLISION PROCEDURE ===
@02_prc_update_collision.sql

PROMPT === PHASE V: SAFE DELETE PROCEDURE ===
@03_prc_delete_collision.sql

PROMPT === PHASE V: COLLISION REPORT PROCEDURE ===
@06_prc_collision_report.sql

PROMPT === PHASE V: OBJECT STATUS CHECK ===
@09_verify_phase_v.sql

PROMPT === PHASE V: MASTER SCRIPT FINISHED ===
