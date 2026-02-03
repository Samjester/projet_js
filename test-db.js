// test-db.js
import pool from './connect.js';

try {
    const res = await pool.query('SELECT NOW()');
    console.log("✅ Connexion réussie ! Heure DB :", res.rows[0].now);
    process.exit(0); // On quitte proprement
} catch (err) {
    console.error("❌ Échec de la connexion :", err.message);
    process.exit(1);
}