## Phase VII: Innovation (React + Express + Oracle)

The `innovation/` folder contains a working web application connected to the real Oracle 19c PDB `B_20252SEN321_ERIC_ROADACC_DB`. It has a dashboard, interactive analytics with filters, collision / vehicle / casualty pages, collision registration and update through the existing PL/SQL procedures, and an audit monitoring page for the Phase VI AUDIT_LOG. See [innovation/README.md](innovation/README.md).

**Why React and Express instead of Power BI:** the app reads the real database live, calls PL/SQL procedures, needs no licence, and keeps all business and security rules inside Oracle.
