const express = require('express');
const rankingRepo = require('../repositories/rankingRepo');

const router = express.Router();

/**
 * GET /api/ranking
 * Rota pública: lista o ranking ordenado (?ordenarPor=pontos|gols|assistencias|jogos&busca=).
 */
router.get('/', (req, res) => {
  const { busca, ordenarPor } = req.query;
  const ranking = rankingRepo.listar({ busca, ordenarPor });
  return res.json({ total: ranking.length, ranking });
});

module.exports = router;
