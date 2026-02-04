import express from "express";
import pool from '../connect.js';
const router = express.Router();

//get route de tout les listes d'un utilisateur par son id
router.get('/:userId/lists', async (req, res) => {
    try{
        const {userId} = req.params;

        if(isNaN(userId)){

            return res.status(400).json({error : 'votre identifiant est incorrect'});
        }
        const result = await pool.query(
            'SELECT * FROM lists WHERE user_id = $1 ORDER BY created_at DESC',
            [userId]
        );

        res.json(result.rows);
    } catch (err){
        console.error('ERREUR lors de la récupération des listes :', err);
        res.status(500).json({ error: 'Erreur serveur lors de la récupération des listes' });
    }
});


//post route to create a new list for a user

router.post('/:userId/lists', async (req, res) => {

    try{
        const {userId} = req.params;
        const {title, description} = req.body;

//validation pour le titre et la description 
        if(!title || !description.trim() === '') {
            return res.status(400).json({error : 'le titre et la description sont obligatoire'});

        }
//validtion pour l'id utilisateur      
        if (isNaN(userId)) {
            return res.status(400).json({error : 'votre identifiant est incorrect'});
        
        }

        //verification que l'utilisateur existe

        const userCheck = await pool.query('SELECT * FROM users WHERE id = $1', [userId]);
        if(userCheck.rows.length === 0) {
            return res.status(404).json({error : 'utilisateur non trouvé '})

        }

        // genère le code de partage unique 

        const shareCode = Math.random().toString(36).substring(2, 10).toUpperCase();

        const result = await pool.query(
            'INSERTO INTO lists (user_id, title, description, share_ode) VALUES ($1, $2, $3, $4) RETURNING *',
            [userId, title, description || null, shareCode]

        );

        res.status(201).json(result.rows[0]);

    }catch (err) {
        console.error('Erreur lors de la création de la liste :', err);
        res.status(500).json({error : 'erreur serveur lors de la creation de la liste'});
    }



});

export default router;