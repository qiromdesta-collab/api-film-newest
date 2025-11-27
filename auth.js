const jwt = require(`jsonwebtoken`);
// Pastikan JWT_SECRET diisi dari environment variable (misalnya, file .env)
const JWT_SECRET = process.env.JWT_SECRET; 

/**
 * Middleware untuk memverifikasi token JWT yang dikirim melalui header Authorization.
 * Jika valid, payload pengguna akan dimasukkan ke req.user.
 */
function authenticateToken(req, res, next) {
    // 1. Ambil header Authorization
    const authHeader = req.headers[`authorization`];
    // Ambil token (misal: "Bearer <token>" -> ambil bagian ke-1)
    const token = authHeader && authHeader.split(` `)[1];

    // 2. Cek jika token tidak ada
    if (token == null) {
        return res.status(401).json({ 
            error: `Akses ditolak, token tidak ditemukan` 
        });
    }

    // 3. Verifikasi token
    jwt.verify(token, JWT_SECRET, (err, decodedPayload) => {
        // Cek jika verifikasi gagal (misal: token expired, secret salah)
        if (err) {
            console.error("JWT Verify Error:", err.message);
            return res.status(403).json({ 
                error: `Token tidak valid atau kedaluwarsa` 
            });
        }
        
        // 4. Token valid: Simpan data user dari payload ke objek request
        req.user = decodedPayload.user;
        
        // 5. Lanjutkan ke middleware/handler selanjutnya
        next();
    });
}

module.exports = authenticateToken; // Agar bisa di-import di file app.js