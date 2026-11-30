
LOAD DATA
INFILE 'D:\ROAD_TRAFFIC_ACCIDENT_ANALYSIS\02_DATA\casualties.csv'
APPEND
INTO TABLE CASUALTY_STG
FIELDS TERMINATED BY ',' OPTIONALLY ENCLOSED BY '"'
TRAILING NULLCOLS
(
    collision_index CHAR(30) "TRIM(:collision_index)",
    collision_year DECIMAL EXTERNAL,
    collision_ref_no CHAR(30) "TRIM(:collision_ref_no)",
    vehicle_reference DECIMAL EXTERNAL,
    casualty_reference DECIMAL EXTERNAL,
    casualty_class DECIMAL EXTERNAL,
    sex_of_casualty DECIMAL EXTERNAL,
    age_of_casualty DECIMAL EXTERNAL,
    age_band_of_casualty DECIMAL EXTERNAL,
    casualty_severity DECIMAL EXTERNAL,
    pedestrian_location DECIMAL EXTERNAL,
    pedestrian_movement DECIMAL EXTERNAL,
    car_passenger DECIMAL EXTERNAL,
    bus_or_coach_passenger DECIMAL EXTERNAL,
    pedestrian_road_maintenance_worker DECIMAL EXTERNAL,
    casualty_type DECIMAL EXTERNAL,
    casualty_imd_decile DECIMAL EXTERNAL,
    lsoa_of_casualty CHAR(30) "TRIM(:lsoa_of_casualty)",
    enhanced_casualty_severity DECIMAL EXTERNAL,
    casualty_injury_based DECIMAL EXTERNAL,
    casualty_adjusted_severity_serious DECIMAL EXTERNAL,
    casualty_adjusted_severity_slight DECIMAL EXTERNAL,
    casualty_distance_banding DECIMAL EXTERNAL,
    escooter_flag DECIMAL EXTERNAL
)
