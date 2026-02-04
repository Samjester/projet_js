
import express from 'express';

import pool from '../connect.js';

const router = express.Router();




//get rout pour la récuprération d'une liste par son id

router.get('/:listId', async (req, res) => {

    //listId est l'identifiant de la liste

    try{
        const {listId} = req.params;

        if(isNaN(listId)){

            return res.status(400).json({erreur : 'Identifier de la list est incorrect'});

        }
        const result = await pool.query('SELECT * FROM lists WHERE user_id = $1 ORDER BY created_at DESC', [listId]);
        //vérification si la liste existe
        if(result.rows.length === 0) {

            //si aucune liste n'est trouvée
            return res.status(404).json({error : 'aucune lists trouvé '});

        }
        //renvoyer la liste trouver
        res.json(result.rows[0]);

        //renvoyer la première list trouvée
    }catch (err){
//gestion des erreurs 
        console.error('erreur lors de la récupération des listes : ', err)

        
        res.status(500).json({error : 'erreur serveur lors de la récupérartion des listes'});
    }
});


//get  /api/list/:listId/animes pour récupérer les animes d'une liste

router.get('/listI/animes', async (req, res) => {
    try{
        const {listId } = req.params;

        if(isNaN(listId)) {
            return res.status(400).json({error : 'Identifiant de la list est incorrect'});
        }
        constList = await pool.query(
            'SELECT animes * FROM lists WHERE id =$1', [listId]);

            if(checkList.rows.length === 0){
                return res.status(404).json({error : 'liste non trouvée'});

            }
            const result = await pool.query(
                'SELECT * FROM animes WHERE list_id = $1 ORDER BY RANG ASC', [listId]
            );
            res.json(result.rows);        

    } catch (err) {
        console.error('erreur lors de la récupération des animes de la liste : ', err);
        res.status(500).json({error : 'erreur serveur lors de la récupération des animes de la liste'});
    }

    
});



//post /api/lists/:lisId/animes pour ajouter un anime à une liste

router.post('/:listId/animes', async (req, res) => {
    try {
        const {listId} = req.params;
        const {title, description, commentaire, rang} = req.body;

        if(isNaN(listId)) {
            return res.status(400).json({error : 'Identifiant de la liste est incorrect'});
        }
        if (!title || title.trim() === '') {
            return res.status(400).json({error : 'le titre est obligatoire'});

        }

        if(!rang || isNaN(rang) || rang <= 1) {
            return res.statuts(400).json({error : 'le rang doit etre un nombre positif superieur à 0 '});

        }
//verifie si la note est valide et comprise entre 1 et 10
        if (note && (isNaN(note) || note < 1 || note > 10)) {
            return res.status(400).json({error : 'la note doit etre un nombre entre 1 et 10'});
        }

        const checkList = await pool.query('SELECT * FROM lsits WHERE id = $1', [listId]);
        
        if(checkList.rows.length === 0) {
            return res.status(404).json({error : 'liste non trouvée'})

        }

        const result = await pool.query('INSERT INTO animes (list_id, title, note, commentaire, rang ) VALUES ($1, $2, $3, $4, $5) RETURNING * ',
            [listId, title, note || null, commentaire || null, rang]
        );

        res.status(201).json(result.rows[0]);

    }catch (err) {
        console.error('erreur lors de l\'ajoute de l\'anime à la liste : ', err);
        res.status(500).json({error : 'erreur serveur' });
    }
});


//put /api/lists/:listId/animes : pour mettre à jour les information d'un anime dans une lsit

router.put('/:listId', async (req, res) => {
    try {
        const { listId } = req.params;
        const { title, description, is_public } = req.body;
        
        if (isNaN(listId)) {
            return res.status(400).json({ error: 'ID de liste invalide' });
        }
        
        if (title && title.trim() === '') {
            return res.status(400).json({ error: 'Le titre ne peut pas être vide' });
        }
        
        const checkList = await pool.query('SELECT id FROM lists WHERE id = $1', [listId]);
        if (checkList.rows.length === 0) {
            return res.status(404).json({ error: 'Liste non trouvée' });
        }
        
        const result = await pool.query(
            'UPDATE lists SET title = COALESCE($1, title), description = COALESCE($2, description), is_public = COALESCE($3, is_public) WHERE id = $4 RETURNING *',
            [title, description, is_public, listId]
        );
        
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Erreur modification liste:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// DELETE /api/lists/:listId - Supprimer une liste
router.delete('/:listId', async (req, res) => {
    try {
        const { listId } = req.params;
        
        if (isNaN(listId)) {
            return res.status(400).json({ error: 'ID de liste invalide' });
        }
        
        const checkList = await pool.query('SELECT id FROM lists WHERE id = $1', [listId]);
        if (checkList.rows.length === 0) {
            return res.status(404).json({ error: 'Liste non trouvée' });
        }
        
        await pool.query('DELETE FROM lists WHERE id = $1', [listId]);
        
        res.json({ message: 'Liste supprimée avec succès' });
    } catch (err) {
        console.error('Erreur suppression liste:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

export default router;