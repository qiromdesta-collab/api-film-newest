const mongoose = require('mongoose');

// Skema untuk entitas Sutradara (Director)
const directorSchema = new mongoose.Schema({
    // Atribut 'name'
    name: {
        type: String,
        required: [true, 'Nama sutradara wajib diisi.'],
        trim: true // Menghapus spasi putih di awal dan akhir
    },
    // Atribut 'birthYear'
    birthYear: {
        type: Number,
        required: [true, 'Tahun lahir wajib diisi.'],
        min: [1800, 'Tahun lahir tidak valid.'] // Tambahkan validasi sederhana
    }
    }, 
    // Tambahkan opsi timestamps: true untuk createdAt dan updatedAt otomatis
    { timestamps: true } 
);

// Buat Model Mongoose dengan nama 'Director'
const Director = mongoose.model('Director', directorSchema);

module.exports = Director;
