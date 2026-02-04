import dotenv from "dotenv";
dotenv.config();
import cors from "cors";

import userRoutes from './routes/userRoutes.js';
import listRoutes from './routes/listRoutes.js';
import animeRoutes from './routes/animeRoutes.js';

import express from "express";
const app = express();
const port = 3003;
    
app.use(cors());      
app.use(express.json()); 



app.use('/api/users', userRoutes);
app.use('/api/lists', listRoutes);
app.use('/api/animes', animeRoutes);

// import pool from './connect.js';  






app.listen(port, () => {
    console.log(`✅ Serveur lancé sur http://localhost:${port}`);
});