const path = require('path');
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

const publicDir = path.join(__dirname, '..', 'public');
app.use(express.static(publicDir));

const paginas = {
  '/': 'index.html',
  '/fut': 'mensaleiros.html',
  '/mensaleiros': 'mensaleiros.html',
  '/store': 'store.html',
  '/produto': 'produto.html',
  '/carrinho': 'carrinho.html',
  '/pagamento': 'pagamento.html',
  '/ranking': 'ranking.html',
};

for (const [rota, arquivo] of Object.entries(paginas)) {
  app.get(rota, (req, res, next) => {
    res.sendFile(path.join(publicDir, arquivo), (err) => {
      if (err) next();
    });
  });
}

app.use('/api', (req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

app.use((req, res) => {
  res.status(404).send('Página não encontrada.');
});

app.use((err, req, res, _next) => {
  console.error(err);
  res.status(500).json({ erro: 'Erro interno do servidor.' });
});

module.exports = app;
