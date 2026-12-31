ALTER TABLE accounts ADD COLUMN requested_role VARCHAR(16);
ALTER TABLE accounts ADD COLUMN application_status VARCHAR(16);
ALTER TABLE accounts ADD CONSTRAINT valid_role_application CHECK (
    (requested_role IS NULL AND application_status IS NULL) OR
    (requested_role IS NOT NULL AND requested_role IN ('VOLUNTEER','PROVIDER')
     AND application_status IS NOT NULL AND application_status IN ('PENDING','APPROVED','REJECTED'))
);
