PHASE VI — ADVANCED PROGRAMMING AND AUDITING
Project: ROAD_TRAFFIC_ACCIDENT_ANALYSIS
Student: Shema Eric | Student ID: 20252SEN321 | Group: B

IMPORTANT
1. This package is a starter implementation based on the Phase VI requirements discussed:
   HOLIDAYS table, audit log, date-checking function, simple triggers, one compound trigger,
   SQL Trace/TKPROF, security and SQL-injection demonstration, tests, and report template.
2. Run scripts as SHEMA_ADMIN in PDB B_20252SEN321_ERIC_ROADACC_DB unless a script says otherwise.
3. Run scripts in the order shown below. Use SQL Developer with F5 (Run Script).
4. Back up your database before testing. Do not run destructive tests against real records.
5. The rules implemented here treat Monday-Friday as forbidden and Saturday/Sunday as allowed,
   except dates listed in HOLIDAYS, which are forbidden. Confirm this interpretation with your lecturer.
6. The holiday table stores dates that fall in the upcoming month; add the actual official dates
   supplied/approved for your assignment. Do not invent public holiday dates.
7. Trigger coverage: COLLISION uses one compound trigger; VEHICLE and CASUALTY use simple
   statement-level triggers. All three tables are protected for INSERT, UPDATE and DELETE.
8. The autonomous audit routine commits each audit record separately so a DENIED record survives
   the rollback caused by RAISE_APPLICATION_ERROR.
9. Test scripts use a SAVEPOINT and ROLLBACK. Do not COMMIT test records.

FOLDER CONTENTS
plsql/
  01_create_holidays_and_audit.sql
  02_create_date_check_function.sql
  03_create_audit_procedure.sql
  04_create_simple_triggers.sql
  05_create_compound_trigger.sql
  06_insert_holiday_template.sql
queries/
  07_verify_phase_vi_objects.sql
  08_test_date_function.sql
  09_test_triggers.sql
  10_test_audit_log.sql
  11_sql_injection_demo.sql
  12_security_permissions_template.sql
trace/
  13_trace_transaction_a.sql
  14_trace_transaction_b.sql
  15_tkprof_instructions.txt
docs/
  PHASE_VI_REPORT_TEMPLATE.md
screenshots/
  screenshot_checklist.txt

EXECUTION ORDER
1. plsql/01_create_holidays_and_audit.sql
2. plsql/02_create_date_check_function.sql
3. plsql/03_create_audit_procedure.sql
4. plsql/04_create_simple_triggers.sql
5. plsql/05_create_compound_trigger.sql
6. Add official holiday dates using 06_insert_holiday_template.sql as a template.
7. Run the verification and tests under queries/.
8. Complete SQL Trace/TKPROF steps in trace/.
9. Complete report and screenshots.

IMPORTANT ABOUT CURRENT DATABASE STATE
If you already created HOLIDAYS and AUDIT_LOG manually, do NOT rerun script 01 unchanged.
Use the verification query first. If the tables exist, keep them and continue with script 02.
Scripts 02-05 use CREATE OR REPLACE where appropriate, so they can be rerun.

Do not share passwords, connection strings containing passwords, or database credentials in screenshots.
