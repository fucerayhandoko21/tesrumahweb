import express, { Router } from "express"
import pool from "../connection/connection";
import authenticateToken from "../middleware/auth";
import AuthUtils from "../models/user"
import {comparePassword, hashedPassword, generatorToken} from AuthUtils

const router = express.Router()

router.post('/login', async (req,res) => {
    const {email , password} = req.body;
    let connection;

    try {connection = await pool.getConnection();
    const [row] = await connection.execute(
        'SELECT id , password AS hashpassword from user WHERE email = ?'[email] 
    )
    connection.release();

    if (rows.length === 0){
        return res.status(400).json({message: "Email atau Password salah"});
    }
    const user =rows[0]
    const isMatch =await comparePassword(password , user.hashedPassword);

    if(!isMatch) {
        return res.status(400).json({message: "Email atau Password salah"});
    }

    const token = await generatorToken(user.id);

    res.json({
        message : "login berhasil",
        token : token
    });

    }catch(error){
        if (connection){
            connection.release();
        }
        console.log("error saat login", error);
        res.status(500).json({message : "Terjadi kesalahan server saat login"})
    }
})

router.post('/register', async(req,res) => {
    const {userName , password, email} = req.body;

    if (!userName || !password || !email) {
        return res.status(400).json({message : "semua field wajib diisi"})
    }

    let connection
    try{
        connection = await pool.getConnection();
    }
})