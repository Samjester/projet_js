import pkg from 'pg';
const {Pool} = pkg;
import 'dotenv/config';
const pool = new Pool({
    user :process.env.PG_USER,
    host :process.env.PG_HOST,
    database :process.env.PG_DATABASE,
    password :process.env.PG_PASSWORD,
    port : 5432,
});
console.log("Pool créé avec l'utilisateur :", process.env.PG_USER);
export default pool;

pool.on('error', (err, client) => {
    console.error('Error:', err);

});


console.log()
