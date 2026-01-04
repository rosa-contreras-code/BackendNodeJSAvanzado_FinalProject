//verifica si el usuario tiene el rol de 'administrador'.
async function isAdmin(req, res, next){
    if (req.usuario && req.usuario.tipo_usuario === 'administrador') {
        next();
    }else{
        res.status(403).json({ message: 'Acceso denegado, usuario no es administrador'});
    }
}

module.exports = { isAdmin };