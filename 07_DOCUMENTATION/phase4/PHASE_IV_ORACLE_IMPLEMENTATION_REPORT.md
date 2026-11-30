# PHASE IV: ORACLE DATABASE IMPLEMENTATION REPORT

## Project Information

**Project Title:** Road Traffic Accident Analysis  
**Student:** Shema Eric  
**Student ID:** 20252SEN321  
**Institution:** Adventist University of Central Africa (AUCA)  
**Course:** INSY 8311 - Database Development with PL/SQL  
**Database:** Oracle Database 19c  
**Schema:** SHEMA_ADMIN  
**PDB:** B_20252SEN321_ERIC_ROADACC_DB  
**Dataset:** STATS19 Road Safety Data - 2025  

---

## 1. Introduction

Phase IV focuses on implementing the Road Traffic Accident
Analysis database using Oracle Database 19c.

The implementation provides a structured database for storing
and analyzing road traffic collisions, vehicles involved in
collisions, and casualties.

The database supports data verification, relational integrity,
and SQL-based analysis of road safety information.

## 2. Database Environment

The database implementation uses:

- Oracle Database 19c Enterprise Edition.
- Project Pluggable Database (PDB).
- SHEMA_ADMIN database schema.
- RTA_DATA tablespace.
- RTA_IDX tablespace.
- RTA_TEMP tablespace.
- Oracle SQL Developer.
- SQL*Loader for CSV data import.

## 3. Database Tables

Three main relational tables were implemented.

### 3.1 COLLISION

Stores collision-level information, including collision
identifiers, year, date, time, and location-related attributes.

Primary key: COLLISION_INDEX.

### 3.2 VEHICLE

Stores information about vehicles involved in road collisions.

Composite primary key:
(COLLISION_INDEX, VEHICLE_REFERENCE).

Foreign key:
COLLISION_INDEX references COLLISION(COLLISION_INDEX).

### 3.3 CASUALTY

Stores information about people involved in road collisions.

Composite primary key:
(COLLISION_INDEX, CASUALTY_REFERENCE).

Foreign key:
COLLISION_INDEX references COLLISION(COLLISION_INDEX).

## 4. Data Import and Loading

The 2025 STATS19 CSV datasets were loaded using Oracle SQL*Loader.

The import process used staging tables and data verification
before transferring records into the final database tables.

The vehicle dataset required correcting the COLLISION_REF_NO
column to VARCHAR2(30), because some source values contain
letters as well as numbers.

A collision ID mapping table was used to normalize collision
identifiers and match vehicle and casualty records to the
original collision records.

## 5. Imported Data Summary

The final verified record counts are:

| Database Table | Records |
|---|---:|
| COLLISION | 101,525 |
| VEHICLE | 183,948 |
| CASUALTY | 127,883 |
| TOTAL | 413,356 |

All three datasets represent the 2025 reporting year.

## 6. Data Quality Verification

The following checks were performed:

- Total record counts were verified.
- Collision year was checked.
- Missing collision identifiers were checked.
- Unmatched vehicle and casualty collision identifiers
  were checked.
- Duplicate vehicle composite keys were checked.
- Duplicate casualty composite keys were checked.
- Collision identifier normalization was performed.
- Data was transferred into the final relational tables.

The vehicle staging table contained 183,948 records.
The unmatched vehicle check returned zero.
The duplicate vehicle key check returned zero.
The missing vehicle collision identifier check returned zero.

The casualty staging and matching checks were also completed
before the final casualty records were inserted.

## 7. Constraints and Referential Integrity

The following constraints were verified as ENABLED:

| Table | Constraint | Type |
|---|---|---|
| COLLISION | PK_COLLISION | Primary Key |
| VEHICLE | PK_VEHICLE | Primary Key |
| VEHICLE | FK_VEHICLE_COLLISION | Foreign Key |
| CASUALTY | FK_CASUALTY_COLLISION | Foreign Key |

Oracle-generated check constraints were also enabled.

These constraints help maintain uniqueness and valid
relationships between the main database tables.

## 8. Index Verification

The following primary-key indexes were verified:

| Table | Index | Uniqueness | Status |
|---|---|---|---|
| COLLISION | PK_COLLISION | UNIQUE | VALID |
| VEHICLE | PK_VEHICLE | UNIQUE | VALID |
| CASUALTY | PK_CASUALTY | UNIQUE | VALID |

These indexes support primary-key uniqueness and data access.

## 9. SQL Analysis

Ten SQL analysis queries were created and executed.

The queries cover:

1. Overall database record counts.
2. Casualties by severity.
3. Casualties by sex.
4. Casualties by age band.
5. Casualties by casualty type.
6. Vehicles by vehicle type.
7. Vehicles by propulsion code.
8. Casualties associated with collisions.
9. Vehicles associated with collisions.
10. Average casualty age by severity.

### Example Analysis Result

The average casualty age query returned:

| Severity Code | Average Age | Casualties |
|---|---:|---:|
| 1 | 48.85 | 1,538 |
| 2 | 40.68 | 27,545 |
| 3 | 37.81 | 96,059 |

A total of 125,142 casualty records had valid ages
included in this calculation.

Severity codes should be interpreted using the official
STATS19 data definitions and lookup tables.

## 10. Screenshots and Evidence

Implementation screenshots are stored in:

screenshots/phase4/

Evidence includes:

- Oracle database and PDB setup.
- Tablespace configuration.
- Main table structures.
- Collision data import.
- Casualty data import and verification.
- Vehicle data import and verification.
- Collision ID mapping and matching.
- Database constraints.
- Primary-key indexes.
- Final database record counts.
- SQL analysis results.

## 11. Conclusion

Phase IV has successfully implemented the main Oracle
database structures for the Road Traffic Accident Analysis
project.

The three principal datasets were imported, and their
record counts, data relationships, constraints, and
primary-key indexes were verified.

The database now contains 413,356 records across the
COLLISION, VEHICLE, and CASUALTY tables.

The implementation provides a foundation for further
road safety analysis, reporting, and visualization.

## 12. Future Improvements

- Complete and align the logical ERD with the implemented
  database design.
- Add official STATS19 lookup tables to translate numeric
  category codes into meaningful descriptions.
- Evaluate additional indexes for frequently used queries.
- Develop further analytical reports and visualizations.
- Integrate Power BI for interactive road safety dashboards.

---

**End of Phase IV Implementation Report**
