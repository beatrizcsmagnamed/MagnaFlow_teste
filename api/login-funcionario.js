export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ erro: "Método não permitido" });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const email = String(body.email || "").trim().toLowerCase();
  const senha = String(body.senha || "");
  const emailModelo = process.env.FUNCIONARIO_EMAIL || "beatrizsonoro@magnamed.com.br";
  const senhaModelo = process.env.FUNCIONARIO_SENHA || "123";

  if (!email || !senha) {
    return res.status(400).json({ erro: "Email e senha são obrigatórios" });
  }

  if (email !== emailModelo.toLowerCase() || senha !== senhaModelo) {
    return res.status(401).json({ erro: "Credenciais inválidas" });
  }

  return res.status(200).json({
    message: "Login bem-sucedido",
    funcionario: {
      id: 2,
      nome: "Beatriz Sonoro",
      email: emailModelo,
      cargo: "Colaborador",
    },
  });
}