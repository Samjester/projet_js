import express from "express";
const app = express();
const port = 3000;
import cors from "cors";    
app.use(cors());      
app.use(express.json()); 
import dotenv from "dotenv";
dotenv.config();
import pool from './connect.js';  


app.get('/api/users', async (_req, res) => {
    // C'est ici que le "try/catch/pool.query" prend tout son sens
    try {
        const result = await pool.query('SELECT * FROM users');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('api/users/', (req, res) => {

}) 




























































app.listen(port, () => {
    console.log(`server lancer localhost:3000 ${port}`)
})