import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, PlusCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface EquipmentForm {
  nome: string;
  NS: string;
  status: string;
}

const formatCNPJ = (value: string) => {
  const clean = value.replace(/\D/g, "");
  return clean
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2")
    .slice(0, 18);
};

const CadastroCliente = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [nome, setNome] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [telefone, setTelefone] = useState("");
  const [contato, setContato] = useState("");
  const [cep, setCep] = useState("");
  const [numero, setNumero] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [cepLoading, setCepLoading] = useState(false);
  const [equipamentos, setEquipamentos] = useState<EquipmentForm[]>([
    { nome: "", NS: "", status: "em_dia" },
  ]);
  const [saving, setSaving] = useState(false);

  const handleAddEquipment = () => {
    setEquipamentos((prev) => [...prev, { nome: "", NS: "", status: "em_dia" }]);
  };

  const handleRemoveEquipment = (index: number) => {
    setEquipamentos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const updateEquipment = (index: number, field: keyof EquipmentForm, value: string) => {
    setEquipamentos((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const formatCEP = (value: string) => {
    const clean = value.replace(/\D/g, "");
    return clean
      .replace(/^(\d{5})(\d)/, "$1-$2")
      .slice(0, 9);
  };

  const fetchAddressFromCEP = async (cepValue: string) => {
    const cleanCep = cepValue.replace(/\D/g, "");

    if (cleanCep.length !== 8) {
      setBairro("");
      setCidade("");
      setEstado("");
      return;
    }

    setCepLoading(true);

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
      const data = await response.json();

      if (data.erro) {
        throw new Error("CEP não encontrado");
      }

      setBairro(data.bairro || "");
      setCidade(data.localidade || "");
      setEstado(data.uf || "");
    } catch (err) {
      console.error("Erro CEP:", err);
      toast({
        title: "CEP inválido",
        description: "Não foi possível localizar o endereço pelo CEP.",
        variant: "destructive",
      });
      setBairro("");
      setCidade("");
      setEstado("");
    } finally {
      setCepLoading(false);
    }
  };

  const handleCepChange = async (value: string) => {
    const formatted = formatCEP(value);
    setCep(formatted);

    const cleanCep = formatted.replace(/\D/g, "");
    if (cleanCep.length === 8) {
      await fetchAddressFromCEP(cleanCep);
    } else {
      setBairro("");
      setCidade("");
      setEstado("");
    }
  };

  const handleSubmit = async () => {
    const cleanCNPJ = cnpj.replace(/\D/g, "");
    const cleanCep = cep.replace(/\D/g, "");

    if (!nome || !cleanCNPJ || !telefone || !contato || !cleanCep || !numero) {
      toast({
        title: "Preencha todos os dados",
        description: "Nome, CNPJ, telefone, contato, CEP e número são obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    if (!cidade || !estado || !bairro) {
      toast({
        title: "CEP incompleto",
        description: "Informe um CEP válido para preencher cidade, estado e bairro.",
        variant: "destructive",
      });
      return;
    }

    const validEquipamentos = equipamentos.filter((item) => item.nome.trim());

    if (validEquipamentos.length === 0) {
      toast({
        title: "Adicione pelo menos um equipamento",
        description: "Inclua nome, NS e status para o equipamento.",
        variant: "destructive",
      });
      return;
    }

    const regiao = `${bairro}, ${cidade} - ${estado}, nº ${numero}`;

    setSaving(true);

    try {
      const response = await fetch("/api/clientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          cnpj: cleanCNPJ,
          telefone,
          contato,
          cep: cleanCep,
          numero,
          bairro,
          cidade,
          estado,
          regiao,
          equipamentos: validEquipamentos,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.erro || "Erro ao cadastrar cliente");
      }

      toast({
        title: "Cliente registrado",
        description: "Os dados foram salvos no banco com sucesso.",
      });

      setNome("");
      setCnpj("");
      setTelefone("");
      setContato("");
      setCep("");
      setNumero("");
      setBairro("");
      setCidade("");
      setEstado("");
      setEquipamentos([{ nome: "", NS: "", status: "em_dia" }]);
    } catch (error: any) {
      console.error(error);
      const errorMessage = error?.message?.includes("Failed to fetch")
        ? "Não foi possível conectar ao servidor. Inicie o backend com 'npm run server'."
        : "Verifique os dados e tente novamente.";

      toast({
        title: "Falha ao salvar",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" onClick={() => navigate("/baseinterna")}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar à Base Interna
          </Button>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Nova aba</p>
            <h1 className="text-2xl font-bold">Cadastro de Cliente</h1>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Dados do cliente</CardTitle>
            <CardDescription>Preencha informações do cliente e equipamentos.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Nome</Label>
                <Input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Nome da empresa" />
              </div>
              <div>
                <Label>CNPJ</Label>
                <Input value={cnpj} onChange={(e) => setCnpj(formatCNPJ(e.target.value))} placeholder="00.000.000/0000-00" />
              </div>
              <div>
                <Label>Telefone</Label>
                <Input value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="(00) 00000-0000" />
              </div>
              <div>
                <Label>Contato</Label>
                <Input value={contato} onChange={(e) => setContato(e.target.value)} placeholder="Pessoa para contato" />
              </div>
              <div>
                <Label>CEP</Label>
                <Input
                  value={cep}
                  onChange={(e) => handleCepChange(e.target.value)}
                  placeholder="00000-000"
                />
              </div>
              <div>
                <Label>Número</Label>
                <Input value={numero} onChange={(e) => setNumero(e.target.value)} placeholder="Número da empresa" />
              </div>
              <div>
                <Label>Bairro</Label>
                <Input value={bairro} readOnly placeholder="Bairro" />
              </div>
              <div>
                <Label>Cidade</Label>
                <Input value={cidade} readOnly placeholder="Cidade" />
              </div>
              <div>
                <Label>Estado</Label>
                <Input value={estado} readOnly placeholder="Estado" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Equipamentos</h2>
                <Button variant="outline" size="sm" onClick={handleAddEquipment} className="gap-2">
                  <PlusCircle className="w-4 h-4" /> Adicionar equipamento
                </Button>
              </div>

              {equipamentos.map((equipamento, index) => (
                <div key={index} className="grid gap-4 sm:grid-cols-3 items-end bg-slate-50 p-4 rounded-lg border border-border">
                  <div>
                    <Label>Nome</Label>
                    <Input
                      value={equipamento.nome}
                      onChange={(e) => updateEquipment(index, "nome", e.target.value)}
                      placeholder="Nome do equipamento"
                    />
                  </div>
                  <div>
                    <Label>NS</Label>
                    <Input
                      value={equipamento.NS}
                      onChange={(e) => updateEquipment(index, "NS", e.target.value)}
                      placeholder="Número de série"
                    />
                  </div>
                  <div className="flex gap-2 items-end">
                    <div className="flex-1">
                      <Label>Status</Label>
                      <Input
                        value={equipamento.status}
                        onChange={(e) => updateEquipment(index, "status", e.target.value)}
                        placeholder="em_dia / em_manutencao / precisa_manutencao"
                      />
                    </div>
                    {equipamentos.length > 1 && (
                      <Button
                        variant="ghost"
                        className="mt-6 p-2"
                        onClick={() => handleRemoveEquipment(index)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <Button onClick={handleSubmit} disabled={saving || cepLoading} className="w-full">
              {saving ? "Salvando..." : cepLoading ? "Buscando CEP..." : "Salvar cliente"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CadastroCliente;
