// ONE place that names tables, key columns and PL/SQL objects.
// The server checks these names against the real Oracle dictionary at start-up
// (see `npm run check-schema`). Anything that does not exist is reported and
// skipped, never guessed. Edit this file if your column names differ.
export const S = {
  collision: {
    table: 'COLLISION',
    pk: 'COLLISION_INDEX',
    year: 'COLLISION_YEAR',
    severity: 'COLLISION_SEVERITY',
    // columns users may filter by (only those that really exist are used)
    filterable: ['COLLISION_YEAR', 'COLLISION_SEVERITY', 'POLICE_FORCE', 'DAY_OF_WEEK',
      'SPEED_LIMIT', 'WEATHER_CONDITIONS', 'LIGHT_CONDITIONS', 'URBAN_OR_RURAL_AREA'],
  },
  vehicle: {
    table: 'VEHICLE',
    fk: 'COLLISION_INDEX',
    type: 'VEHICLE_TYPE',
    filterable: ['COLLISION_YEAR', 'VEHICLE_TYPE', 'SEX_OF_DRIVER', 'VEHICLE_MANOEUVRE'],
  },
  casualty: {
    table: 'CASUALTY',
    fk: 'COLLISION_INDEX',
    severity: 'CASUALTY_SEVERITY',
    age: 'AGE_OF_CASUALTY',
    filterable: ['COLLISION_YEAR', 'CASUALTY_SEVERITY', 'SEX_OF_CASUALTY', 'CASUALTY_CLASS',
      'CASUALTY_TYPE', 'AGE_BAND_OF_CASUALTY'],
  },
  audit: {
    table: 'AUDIT_LOG',
    // detected at runtime from the real columns
    statusCandidates: ['STATUS', 'RESULT', 'ACTION_STATUS', 'ACTION_RESULT', 'OUTCOME', 'ALLOWED_DENIED'],
    dateCandidates: ['ACTION_DATE', 'ACTION_TIME', 'LOG_DATE', 'EVENT_DATE', 'CREATED_AT', 'TIMESTAMP'],
  },
  procs: {
    register: 'PRC_REGISTER_COLLISION',
    update: 'PRC_UPDATE_COLLISION',
    report: 'PRC_COLLISION_REPORT',
    avgAge: 'FN_GET_AVG_CASUALTY_AGE',
    count: 'FN_GET_COLLISION_COUNT',
    // PRC_DELETE_COLLISION is intentionally NOT exposed (no destructive actions until reviewed)
  },
};
