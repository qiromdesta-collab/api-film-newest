const sqlite3 = require('sqlite3').verbose();

// Ambil sumber DB dari variabel lingkungan atau gunakan default
const DB_SOURCE = process.env.DB_SOURCE || 'film_management_pure_sql.db';

// Inisialisasi koneksi ke database SQLite
const db = new sqlite3.Database(DB_SOURCE, (err) => {
    if (err) {
        console.error('Gagal menghubungkan ke basis data SQLite:', err.message);
        throw err; 
    }
    
    console.log(`Terhubung ke basis data SQLite: ${DB_SOURCE}`);
    
    // --- 1. Tabel Users (untuk Autentikasi) ---
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
    )`, (err) => {
        if (err) console.error("Gagal membuat tabel users:", err.message);
    });

    // --- 2. Tabel Movies ---
    db.run (`CREATE TABLE IF NOT EXISTS movies (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        director TEXT NOT NULL,
        year INTEGER NOT NULL
    )`, (err) => {
        if (!err) {
            console.log("Tabel 'movies' berhasil dibuat. Menambahkan data awal...");
            const insert = 'INSERT INTO movies (title, director, year) VALUES (?,?,?)';
            db.run(insert, ["Parasite", "Bong Joon-ho", 2019]);
            db.run(insert, ["The Dark Knight", "Christopher Nolan", 2008]);
        }
    });
            
    // --- 3. Tabel Directors ---
    db.run (`CREATE TABLE IF NOT EXISTS directors (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        birthYear INTEGER NOT NULL
    )`, (err) => {
        if (!err) {
            console.log("Tabel 'directors' berhasil dibuat. Menambahkan data awal...");
            const insert = 'INSERT INTO directors (name, birthYear) VALUES (?,?)';
            db.run(insert, ["Christopher Nolan", 1970]);
            db.run(insert, ["Bong Joon-ho", 1969]);
        }
    });
});

// Ekspor instance db
module.exports = db;
