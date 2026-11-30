PHASE II DATABASE DESIGN PACKAGE

Contents:
- PHASE_II_DATABASE_DESIGN_REPORT.docx: main submission report
- PHASE_II_DATA_DICTIONARY.xlsx: core attribute dictionary and relationships
- PHASE_II_NORMALIZATION_REPORT.md: normalization explanation
- diagrams/conceptual_erd.png: conceptual ERD
- diagrams/logical_erd.png: logical ERD

IMPORTANT:
The diagrams and report are based on the three implemented core relations and known source CSV fields.
Before submission, run DESC COLLISION; DESC VEHICLE; DESC CASUALTY; and verify the full physical data dictionary against Oracle.
The CASUALTY-to-VEHICLE relationship is shown as a logical association, not a confirmed enforced foreign key.
