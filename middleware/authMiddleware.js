const jwt = require(`jsonwebtoken`);
const JWT_SECRET = process.env.JWT_SECRET;

// Middleware Autentifikasi (yang sudah ada)
function authenticateToken(req, res, next) {
    const authHeader = req.authHeader[`authorization`];
    const token = authHeader && authHeader.split_(``)[1];
    if (token == null) {
        return res.status(401).json({ error: `Token tidak ditemukan`

        });
        }
        jwt.verify(token, JWT_SECRET, (err, decodedPayload) => {
            if (err) {
        return res.status(403).json({ error: `Token tidak valid`});
        
    }
    req.user = decodedPayload.user; // Sekarang req.user berisi {id, username, role}
    next();
});

}


module.exports = {
    authenticateToken,
    authorizeRole
};