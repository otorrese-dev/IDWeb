INSERT INTO estudiantes (nombre, email, carrera) VALUES
    ('Omar Torres Escalante', 'otorrese@unsa.edu.pe', 'Ingeniería de Sistemas');

INSERT INTO cursos (codigo, nombre, creditos) VALUES
    ('IS-101', 'Introducción al Desarrollo Web', 4),
    ('IS-102', 'Estructuras Discretas II', 4),
    ('IS-103', 'Base de Datos I', 4),
    ('IS-104', 'Programación Orientada a Objetos', 5);

INSERT INTO matriculas (estudiante_id, curso_id, estado) VALUES
    (1, 1, 'activo'),
    (1, 2, 'activo');
