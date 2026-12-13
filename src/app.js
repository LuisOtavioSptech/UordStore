const express = require('express');
const authRoutes = require('./routes/authRoutes');
const produtosRoutes = require('./routes/produtosRoutes');
const jogosRoutes = require('./routes/jogosRoutes');
const rankingRoutes = require('./routes/rankingRoutes');
const mensalidadesRoutes = require('./routes/mensalidadesRoutes');
const pedidosRoutes = require('./routes/pedidosRoutes');
const pagamentosRoutes = require('./routes/pagamentosRoutes');
const webhooksRoutes = require('./routes/webhooksRoutes');

const app = express();

app.use(express.json());

/**
 * GET /api/health
 * Verifica se o servidor está no ar.
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    fase: 1,
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/produtos', produtosRoutes);
app.use('/api/jogos', jogosRoutes);
app.use('/api/ranking', rankingRoutes);
app.use('/api/mensalidades', mensalidadesRoutes);
app.use('/api/pedidos', pedidosRoutes);
app.use('/api/pagamentos', pagamentosRoutes);
app.use('/api/webhooks', webhooksRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

app.use((err, req, res, _next) => {
  console.error(err);
  res.status(500).json({ erro: 'Erro interno do servidor.' });
});

module.exports = app;
