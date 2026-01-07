const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.JWT_SECRET;

async function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(401).json({ message: 'Token no proporcionado' });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(403).json({ message: 'Token inválido' });
    }

    jwt.verify(token, SECRET_KEY, (err, usuario) => {
        if (err) {
            return res.status(403).json({ message: 'Token inválido o expirado' });
        }

        req.usuario = usuario;
        next();
    });
}

module.exports = { authenticateToken };