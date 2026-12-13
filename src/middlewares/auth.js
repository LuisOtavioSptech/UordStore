/**
 * Usuários fictícios usados apenas na Fase 1/2 (login simulado até a Fase 3 com Supabase).
 */
const USUARIOS_SIMULADOS = {
  'usr-cliente': { id: 'usr-cliente', nome: 'Cliente Teste', papel: 'cliente' },
  'usr-mensalista': { id: 'usr-mensalista', nome: 'Mensalista Teste', papel: 'mensalista' },
  'usr-admin': { id: 'usr-admin', nome: 'Admin Uord', papel: 'admin' },
};

const POR_PAPEL = {
  cliente: USUARIOS_SIMULADOS['usr-cliente'],
  mensalista: USUARIOS_SIMULADOS['usr-mensalista'],
  admin: USUARIOS_SIMULADOS['usr-admin'],
};

/**
 * Extrai o ID do usuário simulado a partir do header Authorization (Bearer) ou x-usuario-id.
 */
function extrairUsuarioId(req) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const headerId = req.headers['x-usuario-id'];
  return typeof headerId === 'string' ? headerId.trim() : '';
}

/**
 * Middleware para rotas privadas: exige um usuário simulado válido.
 */
function autenticar(req, res, next) {
  const usuarioId = extrairUsuarioId(req);
  const usuario = USUARIOS_SIMULADOS[usuarioId];

  if (!usuario) {
    return res.status(401).json({
      erro: 'Autenticação necessária. Use POST /api/auth/login-simulado e envie o token no header.',
    });
  }

  req.usuario = usuario;
  return next();
}

/**
 * Middleware para rotas de admin: exige que o usuário autenticado tenha papel "admin".
 */
function exigirAdmin(req, res, next) {
  if (!req.usuario || req.usuario.papel !== 'admin') {
    return res.status(403).json({
      erro: 'Acesso negado. Rota restrita ao admin.',
    });
  }
  return next();
}

module.exports = {
  USUARIOS_SIMULADOS,
  POR_PAPEL,
  autenticar,
  exigirAdmin,
};
