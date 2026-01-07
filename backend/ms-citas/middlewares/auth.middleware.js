const axios = require('axios');
const jwt = require('jsonwebtoken');

async function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(401).json({ message: 'Token no proporcionado' });
    }

    const token = authHeader.split(' ')[1];

    //  MODO TEST: validar JWT localmente
    if (process.env.NODE_ENV === 'test') {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.usuario = decoded;
            return next();
        } catch (error) {
            return res.status(403).json({ message: 'Token inválido en test' });
        }
    }

    // MODO NORMAL: validar con ms-auth
    try {
        const response = await axios.get(
            `${process.env.AUTH_SERVICE_URL}/api/auth/validate`,
            {
                headers: {
                    Authorization: authHeader
                }
            }
        );

        req.usuario = response.data.usuario;
        next();
    } catch (error) {
        return res.status(403).json({ message: 'Token inválido' });
    }
}

module.exports = { authenticateToken };
