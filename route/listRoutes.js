
import express from 'express';

import pool from '../connect.js';

const router = express.Router();




//get rout pour la récuprération d'une liste par son id

router.get('/:listId', async (req, res) => {

    //listId est l'identifiant de la liste

    try{
        const {listId} = req.params;

        if(isNaN(listId)){

            return res.status(400).json({erreur : 'Identifier de la list est incorrect'})

        }
        const result = await pool.query('SELECT * FROM lists WHERE user_id = $1 ORDER BY created_at DESC', [listId]);
        //vérification si la liste existe
        if(resut.rows.length === 0) {

            //si aucune liste n'est trouvée
            return res.status(404).json({error : 'aucune lists trouvé '})

        }
        //renvoyer la liste trouver
        res.json(result.rows[0]);

        //renvoyer la première list trouvée
    }catch (err){
//gestion des erreurs 
        console.error('erreur lors de la récupération des listes : ', err)

        
        res.status(500)({error : 'erreur serveur lors de la récupérartion des listes'})
    }
});
