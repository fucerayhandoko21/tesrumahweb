import express from "express";
import pool from "./connection/connection";
import authRouter from "@/routes/auth"


const app = express();
const PORT = 3000 ;

app.use (express.json);
app.use(express.urlencoded({ extended: true }));


app.listen(PORT ,() => {
    console.log("server running on port :" , PORT)
})