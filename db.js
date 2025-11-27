// db.js
const { Pool } = require('pg');

// Konfigurasi koneksi menggunakan environment variables
// Pastikan variabel ini ada di file .env Anda!
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 5432,
    // Menambahkan SSL/TLS jika Anda menggunakan layanan hosting database
    ssl: {
        rejectUnauthorized: false
    }
});

// Mengekspor fungsi query
module.exports = {
    query: (text, params) => pool.query(text, params),
};

console.log('PostgreSQL Pool initialized.');

// Opsional: Untuk menguji koneksi saat startup
pool.connect()
    .then(client => {
        console.log('Connected to PostgreSQL successfully.');
        client.release(); // Melepaskan client setelah koneksi sukses
    })
    .catch(err => {
        console.error('Error connecting to PostgreSQL:', err.message);
    });