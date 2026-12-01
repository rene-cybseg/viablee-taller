CREATE TABLE IF NOT EXISTS talleres (
 id INT PRIMARY KEY, nombre VARCHAR(100) NOT NULL
);
CREATE TABLE IF NOT EXISTS respuestas (
 taller_id INT NOT NULL, alias VARCHAR(24) NOT NULL,
 momento ENUM('inicio','cierre') NOT NULL,
 posicion SMALLINT NOT NULL CHECK (posicion BETWEEN -100 AND 100),
 PRIMARY KEY(taller_id,alias,momento), FOREIGN KEY(taller_id) REFERENCES talleres(id)
);
INSERT IGNORE INTO talleres VALUES (1,'Balanza financiera');
INSERT IGNORE INTO respuestas VALUES
(1,'Demo01','inicio',-60),(1,'Demo01','cierre',-15),
(1,'Demo02','inicio',70),(1,'Demo02','cierre',35),
(1,'Demo03','inicio',-35),(1,'Demo03','cierre',0),
(1,'Demo04','inicio',25),(1,'Demo04','cierre',25),
(1,'Demo05','inicio',50),(1,'Demo05','cierre',10);
