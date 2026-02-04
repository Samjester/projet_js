import express from 'express';

import pool from '../connect.js';

const router = express.Router();

// PUT /api/animes/:id - Modifier un animé
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const { title, note, commentaire, rang } = req.body;
        
        if (isNaN(id)) {

            return res.status(400).json({ error: 'ID invalide' });
        }
        
        if (title && title.trim() === '') {

            return res.status(400).json({ error: 'Le titre ne peut pas être vide' });
        }
        
        if (note && (isNaN(note) || note < 1 || note > 10)) {

            return res.status(400).json({ error: 'La note doit être entre 1 et 10' });
        }
        
        if (rang && (isNaN(rang) || rang < 1)) {

            return res.status(400).json({ error: 'Le rang doit être positif' });
        }
        
        const checkAnime = await pool.query('SELECT id FROM animes WHERE id = $1', [id]);

        if (checkAnime.rows.length === 0) {

            return res.status(404).json({ error: 'Animé non trouvé' });
        }
        
        const result = await pool.query(
            //met à jour uniquement les champs fournis sans écraser les autres (coalesce) 
            'UPDATE animes SET title = COALESCE($1, title), note = COALESCE($2, note), commentaire = COALESCE($3, commentaire), rang = COALESCE($4, rang) WHERE id = $5 RETURNING *',

            [title, note, commentaire, rang, id]
        );
        
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Erreur modification animé:', err);

        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// DELETE /api/animes/:id - Supprimer un animé
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        if (isNaN(id)) {

            return res.status(400).json({ error: 'ID invalide' });
        }
        
        const checkAnime = await pool.query('SELECT id FROM animes WHERE id = $1', [id]);

        if (checkAnime.rows.length === 0) {

            return res.status(404).json({ error: 'Animé non trouvé' });
        }
        
        await pool.query('DELETE FROM animes WHERE id = $1', [id]);
        
        res.json({ message: 'Animé supprimé avec succès' });

    } catch (err) {

        console.error('Erreur suppression animé:', err);

        res.status(500).json({ error: 'Erreur serveur' });
    }
});

export default router;