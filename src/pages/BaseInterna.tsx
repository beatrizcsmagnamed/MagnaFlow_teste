import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartPulse,
  User,
  Loader2,
  AlertCircle
} from "lucide-react";
import { logoutEmployee } from "@/lib/auth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/* STATUS */
function getStatusConfig(status: string) {
  switch (status) {
    case "em_dia":
      return { color: "bg-green-500 text-white", icon: "✔" };
    case "em_manutencao":
      return { color: "bg-yellow-500 text-white", icon: "⏳" };
    case "precisa_manutencao":
      return { color: "bg-red-500 text-white", icon: "⚠️" };
    default:
      return { color: "bg-gray-300 text-black", icon: "•" };
  }
}

export default function BaseInterna() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutEmployee();
    navigate("/");
  };

  const [searchCNPJ, setSearchCNPJ] = useState("");
  const [clientData, setClientData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* FORMAT CNPJ */
  const formatCNPJ = (value: string) => {
    const clean = value.replace(/\D/g, "");
    return clean
      .replace(/^(\d{2})(\d)/, "$1.$2")
      .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1/$2")
      .replace(/(\d{4})(\d)/, "$1-$2")
      .slice(0, 18);
  };

  /* BUSCA */
  const handleSearch = async () => {
    const cleanCNPJ = searchCNPJ.replace(/\D/g, "");

    if (!cleanCNPJ) {
      setError("Digite um CNPJ válido");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/cliente/${cleanCNPJ}`
      );

      const data = await response.json();

      if (data) {
        setClientData(data);
      } else {
        setClientData(null);
        setError("Cliente não encontrado");
      }
    } catch (err) {
      console.error(err);
      setError("Erro ao buscar cliente");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* NAV */}
      <nav className="flex items-center justify-between px-6 py-5 bg-white shadow">
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <HeartPulse className="w-6 h-6 text-blue-600" />
          <h1 className="font-bold text-lg">MagnaFlow</h1>
        </div>

<Button onClick={handleLogout}>
          <User className="w-4 h-4 mr-2" />
          Sair
        </Button>
      </nav>

      <div className="max-w-5xl mx-auto p-6 space-y-8">

        {/* TÍTULO */}
        <h2 className="text-2xl font-bold text-center">
          Base Interna - Clientes
        </h2>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Base Interna - Buscar Clientes</h2>
            <p className="text-sm text-muted-foreground">Use a pesquisa para encontrar clientes já cadastrados.</p>
          </div>
          <Button onClick={() => navigate("/cadastro-cliente")}>Cadastrar Cliente</Button>
        </div>

        <div className="flex gap-3 flex-col sm:flex-row">
          <Input
            value={searchCNPJ}
            onChange={(e) => setSearchCNPJ(formatCNPJ(e.target.value))}
            placeholder="Buscar por CNPJ"
          />

          <Button onClick={handleSearch} disabled={loading}>
            {loading ? <Loader2 className="animate-spin w-4 h-4" /> : "Buscar"}
          </Button>
        </div>

        {error && (
          <div className="text-red-600 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        {/* RESULTADO */}
        <AnimatePresence>
          {clientData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >

              <Card>
                <CardHeader>
                  <CardTitle>{clientData.nome}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-1">
                  <p><strong>CNPJ:</strong> {clientData.cnpj}</p>
                  {clientData.email && <p><strong>Email:</strong> {clientData.email}</p>}
                  {clientData.telefone && <p><strong>Telefone:</strong> {clientData.telefone}</p>}
                  {clientData.contato && <p><strong>Contato:</strong> {clientData.contato}</p>}
                  {clientData.regiao && <p><strong>Região:</strong> {clientData.regiao}</p>}
                </CardContent>
              </Card>

              <div className="mt-6">
                <h3 className="font-bold mb-2">Equipamentos</h3>

                {clientData.equipments?.length ? (
                  clientData.equipments.map((eq: any) => {
                    const status = getStatusConfig(eq.status);

                    return (
                      <div
                        key={eq.id}
                        className="p-3 bg-white rounded shadow mb-2 flex justify-between"
                      >
                        <span>{eq.nome}</span>
                        <span className={`px-2 py-1 rounded text-xs ${status.color}`}>
                          {status.icon} {eq.status}
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-gray-500">
                    Nenhum equipamento cadastrado
                  </p>
                )}
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
