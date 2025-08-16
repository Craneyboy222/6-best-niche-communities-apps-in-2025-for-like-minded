ALTER TABLE Users ADD CONSTRAINT unique_email UNIQUE (email);
ALTER TABLE Users ADD CONSTRAINT unique_username UNIQUE (username);
ALTER TABLE Votes ADD CONSTRAINT chk_voteType CHECK (voteType IN (1, -1));