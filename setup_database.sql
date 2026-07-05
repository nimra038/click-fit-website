CREATE TABLE users (
    userId INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255),
    password VARCHAR(255),
    type VARCHAR(50),
    active TINYINT(1)
);

DELIMITER $$

CREATE PROCEDURE addUser(
    IN p_email VARCHAR(255),
    IN p_password VARCHAR(255),
    IN p_type VARCHAR(50),
    IN p_active TINYINT(1)
)
BEGIN
    INSERT INTO users (email, password, type, active)
    VALUES (p_email, p_password, p_type, p_active);
END $$

DELIMITER ;

CALL addUser('zoya@example.com', 'hashedpassword123', 'admin', 1);