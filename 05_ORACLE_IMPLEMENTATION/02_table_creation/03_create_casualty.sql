
-- =====================================================
-- PROJECT: ROAD TRAFFIC ACCIDENT ANALYSIS
-- PHASE IV: ORACLE TABLE CREATION
-- TABLE: CASUALTY
-- DATASET: STATS19 CASUALTIES
-- =====================================================

CREATE TABLE CASUALTY (
    collision_index VARCHAR2(30) NOT NULL,
    collision_year NUMBER(4),
    collision_ref_no VARCHAR(30),
    vehicle_reference NUMBER(4),
    casualty_reference NUMBER(4) NOT NULL,
    casualty_class NUMBER(3),
    sex_of_casualty NUMBER(2),
    age_of_casualty NUMBER(3),
    age_band_of_casualty NUMBER(3),
    casualty_severity NUMBER(3),
    pedestrian_location NUMBER(3),
    pedestrian_movement NUMBER(3),
    car_passenger NUMBER(3),
    bus_or_coach_passenger NUMBER(3),
    pedestrian_road_maintenance_worker NUMBER(3),
    casualty_type NUMBER(3),
    casualty_imd_decile NUMBER(3),
    lsoa_of_casualty VARCHAR2(30),
    enhanced_casualty_severity NUMBER(3),
    casualty_injury_based NUMBER(3),
    casualty_adjusted_severity_serious NUMBER(3),
    casualty_adjusted_severity_slight NUMBER(3),
    casualty_distance_banding NUMBER(3),
    escooter_flag NUMBER(2),

    CONSTRAINT pk_casualty
        PRIMARY KEY (collision_index, casualty_reference),

    CONSTRAINT fk_casualty_collision
        FOREIGN KEY (collision_index)
        REFERENCES COLLISION (collision_index)
)
TABLESPACE RTA_DATA;


SELECT table_name, tablespace_name
FROM user_tables
WHERE table_name = 'CASUALTY';


SELECT COUNT(*) AS total_columns
FROM user_tab_columns
WHERE table_name = 'CASUALTY';
SELECT object_name, object_type, status
FROM user_objects
WHERE object_name = 'CASUALTY';

SELECT table_name
FROM user_tables
WHERE table_name IN ('COLLISION', 'VEHICLE', 'CASUALTY');