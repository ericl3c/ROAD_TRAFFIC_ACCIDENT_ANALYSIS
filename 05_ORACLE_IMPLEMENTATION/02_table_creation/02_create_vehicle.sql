
-- =====================================================
-- PROJECT: ROAD TRAFFIC ACCIDENT ANALYSIS
-- PHASE IV: ORACLE TABLE CREATION
-- TABLE: VEHICLE
-- =====================================================

CREATE TABLE VEHICLE (
    collision_index VARCHAR2(30) NOT NULL,
    collision_year NUMBER(4),
    collision_ref_no NUMBER(10),
    vehicle_reference NUMBER(4) NOT NULL,
    vehicle_type NUMBER(4),
    towing_and_articulation NUMBER(4),
    vehicle_manoeuvre_historic NUMBER(4),
    vehicle_manoeuvre NUMBER(4),
    vehicle_direction_from NUMBER(4),
    vehicle_direction_to NUMBER(4),
    vehicle_location_restricted_lane_historic NUMBER(4),
    vehicle_location_restricted_lane NUMBER(4),
    junction_location NUMBER(4),
    skidding_and_overturning NUMBER(4),
    hit_object_in_carriageway NUMBER(4),
    vehicle_leaving_carriageway NUMBER(4),
    hit_object_off_carriageway NUMBER(4),
    first_point_of_impact NUMBER(4),
    vehicle_left_hand_drive NUMBER(2),
    journey_purpose_of_driver_historic NUMBER(4),
    journey_purpose_of_driver NUMBER(4),
    sex_of_driver NUMBER(2),
    age_of_driver NUMBER(3),
    age_band_of_driver NUMBER(3),
    engine_capacity_cc NUMBER(6),
    propulsion_code NUMBER(4),
    age_of_vehicle NUMBER(3),
    generic_make_model VARCHAR2(100),
    driver_imd_decile NUMBER(3),
    lsoa_of_driver VARCHAR2(30),
    escooter_flag NUMBER(2),
    driver_distance_banding NUMBER(4),

    CONSTRAINT pk_vehicle
        PRIMARY KEY (collision_index, vehicle_reference),

    CONSTRAINT fk_vehicle_collision
        FOREIGN KEY (collision_index)
        REFERENCES COLLISION (collision_index)
)
TABLESPACE RTA_DATA;
