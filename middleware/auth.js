import jwt from "jsonwebtoken";
import AuthUtils from "../models/user.js"; 
const { SECRET_KEY } = AuthUtils;

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) {
        return res.status(401).json({ message: 'Akses Ditolak: Token tidak tersedia' });
    }

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Akses ditolak: Token tidak valid' });
        }
        req.user = user;
        next();
    });
};

export default authenticateToken;