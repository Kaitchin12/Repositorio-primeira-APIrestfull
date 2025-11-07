const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost", // seu host (geralmente localhost)

  user: "root", // seu usuário MySQL

  password: "Amorim#2210", // sua senha MySQL (se houver)

  database: "Construtora", // Apenas para testar (pode ser 'mysql' ou outro existente)
});


connection.connect((err) => {
  if (err) {
    console.error("❌ Erro ao conectar no MySQL:", err.message);

    return;
  }

  console.log("✅ Conexão com MySQL estabelecida com sucesso!");
});




const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.get("/principal", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});


app.post("/salvar", (req, res) => {
  const { nome, quantidade, preco } = req.body;

  const sql =
    "INSERT INTO materiais (nome, quantidade, preco) VALUES (?, ?, ?)";

  connection.query(sql, [nome, quantidade, preco], (err) => {
    if (err) {
      console.error("Erro ao inserir dados:", err.message);

      return res.send("❌ Erro ao salvar no banco.");
    }

    res.send("✅ Dados salvos com sucesso!");
  });
});


app.get("/busca", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "busca.html"));
});

app.get("/api/buscar", (req, res) => {
  const { nome } = req.query;

  if (!nome) return res.json([]);

  const sql = "SELECT * FROM materiais WHERE nome LIKE ?";

  connection.query(sql, [`%${nome}%`], (err, results) => {
    if (err)
      return res.status(500).json({ error: "erro ao buscar produto no banco" });
    res.json(results);
  });
});

app.get("/api/listar", (req, res) => {
  const sql = "SELECT * FROM materiais";

  connection.query(sql, (err, results) => {
    if (err) {
      console.error("Erro ao listar materiais:", err);
      return res.status(500).json({ error: "Erro ao buscar dados" });
    }
    res.json(results);
  });
});



app.post("/deletar", (req, res) => {
  const { id } = req.body;

   if (!id) {
    return res.status(400).send("❌ id não informado!");
  }

  const sql =
    "DELETE  FROM materiais WHERE id = ?  ";

  connection.query(sql, [id], (err) => {
    if (err) {
      console.error("Erro ao deletar dados:", err.message);

      return res.send("❌ Erro ao deletar dados no banco.");
    }

    res.send("✅ Dados deletados com sucesso!");
  });



});


app.post("/atualizar", (req, res) => {
  const {id, nome, quantidade, preco } = req.body;

  const sql =
    "UPDATE materiais SET nome = ? , quantidade = ? , preco = ?  WHERE id = ? ";

  connection.query(sql, [nome, quantidade, preco,id], (err) => {
    if (err) {
      console.error("Erro ao autalizar dado:", err.message);

      return res.send("❌ Erro ao salvar no banco.");
    }

    res.send("✅ Dados atualizados  com sucesso!");
  });
});



app.post("/api/login", (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ success: false, message: "Email e senha obrigatórios" });
  }

  const sql = "SELECT * FROM usuarios WHERE email = ? AND senha = ?";
  connection.query(sql, [email, senha], (err, results) => {
    if (err) {
      console.error("Erro ao verificar login:", err);
      return res.status(500).json({ success: false, message: "Erro interno no servidor" });
    }

    if (results.length > 0) {
      return res.json({ success: true, message: "✅ Login realizado com sucesso!" });
    } else {
      return res.json({ success: false, message: "❌ Usuário ou senha incorretos." });
    }
  });
});


app.listen(2009, () => console.log('Servidor rodando em http://localhost:2009/login.html'));

