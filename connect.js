


import pkg from 'pg';
const { Pool } = pkg;
import 'dotenv/config';

const pool = new Pool({
    user: process.env.PG_USER,
    host: process.env.PG_HOST,
    database: process.env.PG_DATABASE,
    password: process.env.PG_PASSWORD,
    port: process.env.PG_PORT || 5432,
});

// Gestion des erreurs
pool.on('error', (err, client) => {
    console.error('❌ Erreur PostgreSQL inattendue :', err);
    process.exit(-1);
});

// Test de connexion
pool.connect((err, client, release) => {
    if (err) {
        console.error('❌ Erreur de connexion à la base de données :', err.stack);
    } else {
        console.log('✅ Connexion à PostgreSQL réussie');
        release();
    }
});

export default pool;
