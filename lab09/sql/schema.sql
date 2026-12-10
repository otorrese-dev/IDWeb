-- Limpieza en orden inverso a las dependencias (útil en desarrollo)
DROP TABLE IF EXISTS matriculas CASCADE;
DROP TABLE IF EXISTS cursos CASCADE;
DROP TABLE IF EXISTS estudiantes CASCADE;
DROP TABLE IF EXISTS administradores CASCADE;

CREATE TABLE IF NOT EXISTS "user_sessions" (
  "sid" varchar NOT NULL COLLATE "default",
  "sess" json NOT NULL,
  "expire" timestamp(6) NOT NULL,
  CONSTRAINT "session_pkey" PRIMARY KEY ("sid") NOT DEFERRABLE INITIALLY IMMEDIATE
) WITH (OIDS=FALSE);

CREATE INDEX IF NOT EXISTS "IDX_session_expire" ON "user_sessions" ("expire");

-- 1. Tabla de Administradores (con relación autorreferencial)
CREATE TABLE administradores (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    creado_por INTEGER NULL,
    CONSTRAINT fk_admin_creador
        FOREIGN KEY (creado_por)
        REFERENCES administradores(id)
        ON DELETE RESTRICT
);

-- 2. Tabla de Estudiantes
CREATE TABLE estudiantes (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    carrera VARCHAR(100) NOT NULL,
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Tabla de Cursos
CREATE TABLE cursos (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    codigo VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(120) NOT NULL,
    creditos SMALLINT NOT NULL,
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_cursos_creditos CHECK (creditos > 0)
);

-- 4. Tabla Intermedia de Matrículas (N:M entre estudiantes y cursos)
CREATE TABLE matriculas (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    estudiante_id INTEGER NOT NULL,
    curso_id INTEGER NOT NULL,
    fecha_matricula TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    estado VARCHAR(20) NOT NULL DEFAULT 'activo',
    CONSTRAINT fk_matricula_estudiante
        FOREIGN KEY (estudiante_id)
        REFERENCES estudiantes(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_matricula_curso
        FOREIGN KEY (curso_id)
        REFERENCES cursos(id)
        ON DELETE RESTRICT,
    CONSTRAINT chk_matricula_estado
        CHECK (estado IN ('activo', 'retirado', 'completado')),
    CONSTRAINT uq_matricula_estudiante_curso
        UNIQUE (estudiante_id, curso_id)
);

-- Índices para consultas frecuentes y llaves foráneas
CREATE INDEX idx_administradores_creado_por ON administradores(creado_por);
CREATE INDEX idx_matriculas_estudiante_id ON matriculas(estudiante_id);
CREATE INDEX idx_matriculas_curso_id ON matriculas(curso_id);
CREATE INDEX idx_matriculas_estado ON matriculas(estado);