
-- =====================================================
-- PROJECT: ROAD TRAFFIC ACCIDENT ANALYSIS
-- PHASE IV: ORACLE TABLE CREATION
-- TABLE: COLLISION
-- STATUS: Already executed successfully in Oracle 19c
-- IMPORTANT: Do not execute this script again while
-- the COLLISION table already exists.
-- =====================================================

CREATE TABLE COLLISION (
    collision_index VARCHAR2(30) NOT NULL,
    collision_year NUMBER(4),
    collision_ref_no NUMBER(10),
    location_easting_osgr NUMBER(10),
    location_northing_osgr NUMBER(10),
    longitude NUMBER(12,8),
    latitude NUMBER(12,8),
    police_force NUMBER(4),
    collision_severity NUMBER(2),
    number_of_vehicles NUMBER(4),
    number_of_casualties NUMBER(4),
    collision_date DATE,
    day_of_week NUMBER(1),
    collision_time VARCHAR2(5),
    local_authority_district NUMBER(10),
    local_authority_ons_district VARCHAR2(30),
    local_authority_highway VARCHAR2(100),
    local_authority_highway_current VARCHAR2(100),
    first_road_class NUMBER(2),
    first_road_number NUMBER(6),
    road_type NUMBER(2),
    speed_limit NUMBER(3),
    junction_detail_historic NUMBER(3),
    junction_detail NUMBER(3),
    junction_control NUMBER(3),
    second_road_class NUMBER(2),
    second_road_number NUMBER(6),
    pedestrian_crossing_human_control_historic NUMBER(3),
    pedestrian_crossing_physical_facilities_historic NUMBER(3),
    pedestrian_crossing NUMBER(3),
    light_conditions NUMBER(3),
    weather_conditions NUMBER(3),
    road_surface_conditions NUMBER(3),
    special_conditions_at_site NUMBER(3),
    carriageway_hazards_historic NUMBER(3),
    carriageway_hazards NUMBER(3),
    urban_or_rural_area NUMBER(2),
    did_police_officer_attend_scene_of_accident NUMBER(2),
    trunk_road_flag NUMBER(2),
    lsoa_of_accident_location VARCHAR2(30),
    enhanced_severity_collision NUMBER(3),
    collision_injury_based NUMBER(3),
    collision_adjusted_severity_serious NUMBER(3),
    collision_adjusted_severity_slight NUMBER(3),
    CONSTRAINT pk_collision PRIMARY KEY (collision_index)
        USING INDEX TABLESPACE RTA_IDX
)
TABLESPACE RTA_DATA;
