import express from 'express';
import { readAllTlunot } from '../DB/functionRead.js';

const Router2 = express.Router();

Router2.get('/alltlunot', async (req, res) => {
  try {      
    const response = await readAllTlunot();
    res.status(200).send(response); 
  } catch (err) {
    console.error('Erreur dans GET /alltlunot :', err);
    res.status(500).send('Erreur serveur lors de la lecture des Tlunot');
  }
});

export default Router2;