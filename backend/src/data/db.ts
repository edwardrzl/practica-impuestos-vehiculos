import Database from "better-sqlite3";

const db = new Database("vehiculos.db");

// Configuración importante (va al abrir, antes de todo)
db.pragma("journal_mode = WAL");   // permite leer mientras se escribe
db.pragma("foreign_keys = ON");    // SQLite ignora las claves foráneas si no lo activas

// Crea la tabla solo si no existe (así el server arranca sin pasos extra)
db.exec(`
  CREATE TABLE IF NOT EXISTS vehiculos (
    placa         TEXT    NOT NULL PRIMARY KEY,
    clase         TEXT    NOT NULL,
    marca         TEXT    NOT NULL,
    modelo        INTEGER NOT NULL,
    cilindraje    INTEGER NOT NULL,
    avaluo        INTEGER NOT NULL
    );
    
    CREATE TABLE IF NOT EXISTS vigencias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    placa TEXT NOT NULL,
    anio INTEGER NOT NULL,
    valor INTEGER NOT NULL,
    descuento INTEGER DEFAULT 0,
    estado TEXT NOT NULL CHECK(estado IN ('pagado', 'pendiente')),
    fecha_pago TEXT,
    fecha_vencimiento TEXT,
    FOREIGN KEY (placa) REFERENCES vehiculos(placa),
    UNIQUE(placa, anio));

    CREATE TABLE IF NOT EXISTS pagos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    placa TEXT NOT NULL,
    vigencias_pagadas TEXT NOT NULL,
    monto_total INTEGER NOT NULL,
    metodo_pago TEXT NOT NULL,
    fecha_pago TEXT NOT NULL,
    FOREIGN KEY (placa) REFERENCES vehiculos(placa))
`);

export default db;