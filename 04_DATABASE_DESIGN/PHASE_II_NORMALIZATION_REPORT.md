# Phase II – Normalization Report

## Purpose
This report explains how the Road Traffic Accident Analysis relational model is organized to reduce duplication and modification anomalies.

## 1NF
- Each row represents one collision, one vehicle, or one casualty.
- Each column stores a single attribute value.
- Repeating vehicle and casualty groups are represented as multiple rows in child tables, not repeating columns in COLLISION.

## 2NF
- COLLISION is identified by `collision_index`.
- VEHICLE is identified by `(collision_index, vehicle_reference)`.
- CASUALTY is identified by `(collision_index, casualty_reference)`.
- Vehicle-specific and casualty-specific attributes depend on their complete composite identifiers.
- Collision-level details are kept in COLLISION rather than repeated as descriptive attributes in every child row.

## 3NF
- Collision facts, vehicle facts, and casualty facts are stored in separate relations.
- Attributes describing a vehicle are held in VEHICLE; attributes describing a casualty are held in CASUALTY; event-level facts are held in COLLISION.
- Coded values should be interpreted through official STATS19 lookup definitions. Separate lookup relations may be added when the design requires controlled descriptions.

## Key constraints
- `COLLISION(collision_index)` – primary key.
- `VEHICLE(collision_index, vehicle_reference)` – composite primary key; `collision_index` references COLLISION.
- `CASUALTY(collision_index, casualty_reference)` – composite primary key; `collision_index` references COLLISION.

## Important relationship qualification
`CASUALTY.vehicle_reference` is an association to a vehicle within the same collision when applicable. Do not enforce it as a mandatory foreign key until the data has been checked for pedestrian casualties and all other valid source cases.

## Limitation and verification requirement
A complete formal 3NF proof for every source column requires checking the full functional dependencies and exact Oracle column definitions. Verify physical data types, nullability, constraints and indexes using `DESC` and `USER_TAB_COLUMNS` / `USER_CONSTRAINTS` before final submission.
