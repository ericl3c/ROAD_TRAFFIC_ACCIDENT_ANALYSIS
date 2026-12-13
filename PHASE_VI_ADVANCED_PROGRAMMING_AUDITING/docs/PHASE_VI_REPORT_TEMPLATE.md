# PHASE VI — ADVANCED PROGRAMMING AND AUDITING

**Student:** Shema Eric  
**Student ID:** 20252SEN321  
**Group:** B  
**Project:** ROAD_TRAFFIC_ACCIDENT_ANALYSIS  
**Course:** INSY 8311 — Database Development with PL/SQL

## 1. Introduction
Describe the purpose of the Phase VI security, auditing, trigger, and performance work.

## 2. HOLIDAYS and AUDIT_LOG tables
Explain the columns and purpose of both tables. Include screenshots of successful creation.

## 3. Date-checking function
Explain how `FN_IS_DML_FORBIDDEN` checks weekdays and dates stored in HOLIDAYS.
Explain how the month/year boundary is handled by storing full DATE values and comparing
the exact calendar date. Describe how you populated upcoming-month holiday dates using
officially verified dates.

## 4. Simple and compound triggers
Explain which tables use simple triggers and which uses the compound trigger.
Explain why the compound trigger was selected and how the rule is enforced.

## 5. Auditing allowed and denied attempts
Explain `PRC_WRITE_AUDIT`, autonomous transactions, and why a denied audit entry remains
available even when the attempted DML statement is rolled back.

## 6. SQL Trace and TKPROF comparison
Insert actual TKPROF results for Transaction A and Transaction B.

| Metric | Transaction A | Transaction B |
|---|---:|---:|
| Parse count | | |
| Execute count | | |
| Fetch count | | |
| CPU time | | |
| Elapsed time | | |
| Disk reads | | |
| Buffer gets | | |

Discuss the observed differences and possible improvements.

## 7. Security and SQL injection
Explain the least-privilege approach, role/permission design, bind variables, and input validation.
Include evidence of the safe bind-variable query and permission checks.

## 8. Testing evidence
Describe weekday-denied, weekend-allowed, holiday-denied, audit-log, and SQL-injection tests.
Include only results actually observed in your database.

## 9. Answers to lecturer questions
1. How does the function decide which upcoming-month holidays apply? How does it handle month/year boundaries?
2. Why use a compound trigger? What limitation or issue can arise with simple triggers?
3. How can a denied attempt still be saved in AUDIT_LOG after rollback?
4. Compare TKPROF parse, execute, and fetch counts/times. What could improve performance?
5. Who can perform which operations, and how are permissions enforced?
6. Where could SQL injection occur? How does the demonstration prevent it?
7. How did you test a weekend and a holiday that falls on a weekday?
8. What did you learn, and what would you improve?

## 10. Personal feedback
Write your own reflection on what you learned, difficulties faced, and improvements.

## 11. Conclusion
Summarize the completed implementation and verified outcomes.
