import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const SECRET_KEY = "kjasdbjsbdbsahdbashdhadd1232";

async function hashPassword(plainPassword) {
    const saltRound = 10;
    return bcrypt.hash(plainPassword, saltRound);
}

async function comparePassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword);
}

async function generatorToken(idUser) {
    const token = jwt.sign({ id: idUser }, SECRET_KEY, { expiresIn: "1h" });
    return token;
}
    
export default {
    hashPassword,
    comparePassword,
    generatorToken,
    SECRET_KEY
};