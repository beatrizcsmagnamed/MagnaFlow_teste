const sqlite3 = require("sqlite3").verbose();
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./banco.db", (err) => {
  if (err) {
    console.error("Erro ao conectar:", err.message);
  } else {
    console.log("Banco conectado!");
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS clientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      cnpj TEXT UNIQUE,
      email TEXT,
      senha TEXT,
      telefone TEXT,
      contato TEXT,
      cep TEXT,
      numero TEXT,
      bairro TEXT,
      cidade TEXT,
      estado TEXT,
      regiao TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS equipamentos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      NS TEXT,
      status TEXT,
      cliente_id INTEGER
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS funcionarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      email TEXT UNIQUE,
      senha TEXT,
      cargo TEXT
    )
  `);

  const clienteModelo = {
    nome: "Cliente Modelo MagnaFlow",
    cnpj: "12345678000195",
    email: "cliente@magnaflow.com",
    senha: "cliente123",
    telefone: "(11) 99999-0000",
    contato: "Cliente Modelo",
    cep: "01001-000",
    numero: "100",
    bairro: "Centro",
    cidade: "Sao Paulo",
    estado: "SP",
    regiao: "Sudeste",
  };

  db.get("SELECT id FROM clientes WHERE cnpj = ?", [clienteModelo.cnpj], (err, cliente) => {
    if (err) {
      console.error("Erro ao verificar cliente modelo:", err.message);
      return;
    }

    if (cliente) return;

    db.run(
      "INSERT INTO clientes (nome, cnpj, email, senha, telefone, contato, cep, numero, bairro, cidade, estado, regiao) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      Object.values(clienteModelo),
      function (insertErr) {
        if (insertErr) {
          console.error("Erro ao criar cliente modelo:", insertErr.message);
          return;
        }

        db.run(
          "INSERT INTO equipamentos (nome, NS, status, cliente_id) VALUES (?, ?, ?, ?)",
          ["Prensa Hidraulica Modelo", "MF-0001", "em_dia", this.lastID]
        );
        console.log("Cliente modelo criado: 12.345.678/0001-95 / cliente123");
      }
    );
  });

  const emailFuncionario = "beatrizsonoro@magnamed.com.br";
  const emailFuncionarioAntigo = "beatrizsonoro@uni9.edu.br";

  db.get("SELECT * FROM funcionarios WHERE email = ?", [emailFuncionario], (err, funcionario) => {
    if (err) {
      console.error("Erro ao verificar funcionário padrão:", err.message);
      return;
    }

    if (funcionario) return;

    db.run(
      "UPDATE funcionarios SET email = ? WHERE email = ?",
      [emailFuncionario, emailFuncionarioAntigo],
      function (updateErr) {
        if (updateErr) {
          console.error("Erro ao atualizar e-mail do funcionário padrão:", updateErr.message);
          return;
        }

        if (this.changes > 0) {
          console.log(`E-mail do funcionário padrão atualizado: ${emailFuncionario}`);
          return;
        }

        db.run(
          "INSERT INTO funcionarios (nome, email, senha, cargo) VALUES (?, ?, ?, ?)",
          ["Beatriz Sonoro", emailFuncionario, "123", "Colaborador"],
          (insertErr) => {
            if (insertErr) {
              console.error("Erro ao inserir funcionário padrão:", insertErr.message);
            } else {
              console.log(`Funcionário padrão criado: ${emailFuncionario} / 123`);
            }
          }
        );
      }
    );
  });

  db.all("PRAGMA table_info(clientes)", (err, columns) => {
    if (!err) {
      const names = columns.map((column) => column.name);
      if (!names.includes("telefone")) {
        db.run("ALTER TABLE clientes ADD COLUMN telefone TEXT");
      }
      if (!names.includes("contato")) {
        db.run("ALTER TABLE clientes ADD COLUMN contato TEXT");
      }
      if (!names.includes("cep")) {
        db.run("ALTER TABLE clientes ADD COLUMN cep TEXT");
      }
      if (!names.includes("numero")) {
        db.run("ALTER TABLE clientes ADD COLUMN numero TEXT");
      }
      if (!names.includes("bairro")) {
        db.run("ALTER TABLE clientes ADD COLUMN bairro TEXT");
      }
      if (!names.includes("cidade")) {
        db.run("ALTER TABLE clientes ADD COLUMN cidade TEXT");
      }
      if (!names.includes("estado")) {
        db.run("ALTER TABLE clientes ADD COLUMN estado TEXT");
      }
      if (!names.includes("regiao")) {
        db.run("ALTER TABLE clientes ADD COLUMN regiao TEXT");
      }
    }
  });
});


const transporter = nodemailer.createTransport({
  host: "smtp.seuprovedor.com",
  port: 587,
  secure: false,
  auth: {
    user: "seuemail@provedor.com",
    pass: "suasenha",
  },
});

app.post("/api/send-problem", async (req, res) => {
  const { equipamento, NS, cliente, mensagem } = req.body;

  const mailOptions = {
    from: '"Sistema MagnaFlow" <seuemail@provedor.com>',
    to: "destino@empresa.com",
    subject: `Problema reportado: ${equipamento}`,
    text: `
Cliente: ${cliente}
Equipamento: ${equipamento} (NS: ${NS})
Mensagem: ${mensagem}
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Email enviado com sucesso" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao enviar email" });
  }
});

app.get("/cliente/:cnpj", (req, res) => {
  const { cnpj } = req.params;

  db.get("SELECT * FROM clientes WHERE cnpj = ?", [cnpj], (err, cliente) => {
    if (err) return res.status(500).json(err);
    if (!cliente) return res.json(null);

    db.all(
      "SELECT * FROM equipamentos WHERE cliente_id = ?",
      [cliente.id],
      (err, equipamentos) => {
        if (err) return res.status(500).json(err);

        res.json({
          ...cliente,
          equipamentos,
        });
      }
    );
  });
});
app.post("/clientes", (req, res) => {
  const { nome, cnpj, email, senha, telefone, contato, cep, numero, bairro, cidade, estado, regiao, equipamentos = [] } = req.body;

  if (!nome || !cnpj) {
    return res.status(400).json({ erro: "Nome e CNPJ são obrigatórios" });
  }

  db.run(
    "INSERT INTO clientes (nome, cnpj, email, senha, telefone, contato, cep, numero, bairro, cidade, estado, regiao) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [nome, cnpj, email || null, senha || null, telefone || null, contato || null, cep || null, numero || null, bairro || null, cidade || null, estado || null, regiao || null],
    function (err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ erro: "Erro ao cadastrar cliente" });
      }

      const clienteId = this.lastID;
      const stmt = db.prepare(
        "INSERT INTO equipamentos (nome, NS, status, cliente_id) VALUES (?, ?, ?, ?)",
        (err) => {
          if (err) {
            console.error(err);
          }
        }
      );

      equipamentos.forEach((equipamento) => {
        stmt.run(
          equipamento.nome || null,
          equipamento.NS || null,
          equipamento.status || "em_dia",
          clienteId
        );
      });

      stmt.finalize((err) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ erro: "Erro ao cadastrar equipamentos" });
        }

        res.json({ id: clienteId });
      });
    }
  );
});

app.post("/login-funcionario", (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: "Email e senha são obrigatórios" });
  }

  db.get("SELECT * FROM funcionarios WHERE email = ? AND senha = ?", [email, senha], (err, funcionario) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ erro: "Erro interno do servidor" });
    }

    if (!funcionario) {
      return res.status(401).json({ erro: "Credenciais inválidas" });
    }

    res.json({ message: "Login bem-sucedido", funcionario: { id: funcionario.id, nome: funcionario.nome, email: funcionario.email, cargo: funcionario.cargo } });
  });
});

app.post("/login-cliente", (req, res) => {
  const cnpj = String(req.body.cnpj || "").replace(/\D/g, "");
  const { senha } = req.body;

  if (!cnpj || !senha) {
    return res.status(400).json({ erro: "CNPJ e senha são obrigatórios" });
  }

  db.get("SELECT id, nome, cnpj, email FROM clientes WHERE cnpj = ? AND senha = ?", [cnpj, senha], (err, cliente) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ erro: "Erro interno do servidor" });
    }

    if (!cliente) {
      return res.status(401).json({ erro: "CNPJ ou senha inválidos" });
    }

    res.json({ message: "Login bem-sucedido", cliente });
  });
});

app.post("/funcionarios", (req, res) => {
  const { nome, email, senha, cargo } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: "Nome, email e senha são obrigatórios" });
  }

  db.run("INSERT INTO funcionarios (nome, email, senha, cargo) VALUES (?, ?, ?, ?)", [nome, email, senha, cargo || "Funcionário"], function (err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ erro: "Erro ao cadastrar funcionário" });
    }

    res.json({ id: this.lastID, message: "Funcionário cadastrado com sucesso" });
  });
});

app.listen(3001, () => console.log("Servidor rodando na porta 3001"));