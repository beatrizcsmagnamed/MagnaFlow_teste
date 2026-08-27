const clienteModelo = {
  id: 1,
  nome: "Cliente Modelo MagnaFlow",
  cnpj: "12345678000195",
  email: "cliente@magnaflow.com",
};

export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ erro: "Método não permitido" });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const cnpj = String(body.cnpj || "").replace(/\D/g, "");
  const senha = String(body.senha || "");
  const cnpjModelo = process.env.CLIENTE_CNPJ || "12345678000195";
  const senhaModelo = process.env.CLIENTE_SENHA || "cliente123";

  if (!cnpj || !senha) {
    return res.status(400).json({ erro: "CNPJ e senha são obrigatórios" });
  }

  if (cnpj !== cnpjModelo || senha !== senhaModelo) {
    return res.status(401).json({ erro: "CNPJ ou senha inválidos" });
  }

  return res.status(200).json({ message: "Login bem-sucedido", cliente: clienteModelo });
}