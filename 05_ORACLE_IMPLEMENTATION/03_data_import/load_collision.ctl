
OPTIONS (SKIP=1, ERRORS=1000)

LOAD DATA
INFILE 'D:\ROAD_TRAFFIC_ACCIDENT_ANALYSIS\02_DATA\collisions.csv'
BADFILE 'D:\ROAD_TRAFFIC_ACCIDENT_ANALYSIS\05_ORACLE_IMPLEMENTATION\03_data_import\collision.bad'
DISCARDFILE 'D:\ROAD_TRAFFIC_ACCIDENT_ANALYSIS\05_ORACLE_IMPLEMENTATION\03_data_import\collision.dsc'

INSERT INTO TABLE COLLISION

FIELDS TERMINATED BY ','
OPTIONALLY ENCLOSED BY '"'
TRAILING NULLCOLS
(
    collision_index CHAR(30) "TRIM(:collision_index)",
    collision_year,
    collision_ref_no CHAR(30),
    location_easting_osgr,
    location_northing_osgr,
    longitude,
    latitude,
    police_force,
    collision_severity,
    number_of_vehicles,
    number_of_casualties,
    collision_date DATE "DD/MM/YYYY",
    day_of_week,
    collision_time CHAR(5),
    local_authority_district,
    local_authority_ons_district CHAR(30),
    local_authority_highway CHAR(100),
    local_authority_highway_current CHAR(100),
    first_road_class,
    first_road_number,
    road_type,
    speed_limit,
    junction_detail_historic,
    junction_detail,
    junction_control,
    second_road_class,
    second_road_number,
    pedestrian_crossing_human_control_historic,
    pedestrian_crossing_physical_facilities_historic,
    pedestrian_crossing,
    light_conditions,
    weather_conditions,
    road_surface_conditions,
    special_conditions_at_site,
    carriageway_hazards_historic,
    carriageway_hazards,
    urban_or_rural_area,
    did_police_officer_attend_scene_of_accident,
    trunk_road_flag,
    lsoa_of_accident_location CHAR(30),
    enhanced_severity_collision,
    collision_injury_based,
    collision_adjusted_severity_serious,
    collision_adjusted_severity_slight
)
