import { useState } from "react";
import { clientes } from "../data/clientes";

interface Equipamento {
  nome: string;
  status: string;
}

interface Cliente {
  nome: string;
  cnpj: string;
  equipamentos: Equipamento[];
}

export default function AreaFuncionario() {
  const [cnpj, setCnpj] = useState("");
  const [resultado, setResultado] = useState<Cliente | null>(null);
  const [erro, setErro] = useState("");

  function buscarCliente() {
    const cnpjLimpo = cnpj.replace(/\D/g, "");

    const cliente = clientes.find(
      (c) => c.cnpj.replace(/\D/g, "") === cnpjLimpo
    );

    if (!cliente) {
      setResultado(null);
      setErro("Cliente não encontrado");
      return;
    }

    setErro("");
    setResultado(cliente);
  }

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>

      <h1>Área do Funcionário</h1>

      {/* INPUT */}
      <input
        type="text"
        placeholder="Digite o CNPJ"
        value={cnpj}
        onChange={(e) => setCnpj(e.target.value)}
        style={{
          padding: 10,
          marginRight: 10,
          border: "1px solid #ccc",
          borderRadius: 6
        }}
      />

      {/* BOTÃO */}
      <button
        onClick={buscarCliente}
        style={{
          padding: "10px 15px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: 6,
          cursor: "pointer"
        }}
      >
        Buscar
      </button>

      {/* ERRO */}
      {erro && (
        <p style={{ color: "red", marginTop: 10 }}>
          {erro}
        </p>
      )}

      {/* RESULTADO */}
      {resultado && (
        <div style={{ marginTop: 20 }}>

          <h2>{resultado.nome}</h2>

          {resultado.equipamentos?.length > 0 ? (
            resultado.equipamentos.map((eq, index) => (
              <div
                key={index}
                style={{
                  padding: 10,
                  marginTop: 10,
                  border: "1px solid #ddd",
                  borderRadius: 6
                }}
              >
                <p><strong>{eq.nome}</strong></p>
                <p>Status: {eq.status}</p>
              </div>
            ))
          ) : (
            <p>Sem equipamentos cadastrados</p>
          )}

        </div>
      )}
    </div>
  );
}
