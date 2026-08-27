import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  User,
  Wrench,
  Calendar,
  Loader2,
  AlertCircle
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// STATUS COLORS
const statusStyle: any = {
  "em_dia": "bg-green-100 text-green-700",
  "em_manutencao": "bg-yellow-100 text-yellow-700",
  "atrasado": "bg-red-100 text-red-700"
};

const statusLabel: any = {
  "em_dia": "Em dia",
  "em_manutencao": "Em manutenção",
  "atrasado": "Atrasado"
};

// MOCK
const mockData: any = {
  "12345678000199": {
    client: "MedLab Hospitalar LTDA",
    representatives: [
      {
        id: "rep1",
        name: "hospital regional de São Paulo",
        equipments: [
          {
            id: "eq1",
            name: "Oxymag MAX",
            lastMaintenance: "10/02/2026",
            status: "atrasado"
          },
          {
            id: "eq2",
            name: "VentMeter",
            lastMaintenance: "20/03/2026",
            status: "em_manutencao"
          }
        ]
      },
      {
        id: "rep2",
        name: "hospital são luiz",
        equipments: [
          {
            id: "eq3",
            name: "Fleximag Pro",
            lastMaintenance: "01/04/2026",
            status: "em_dia"
          }
        ]
      }
    ]
  }
};

export default function Representantes() {
  const navigate = useNavigate();

  const [searchCNPJ, setSearchCNPJ] = useState('');
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const formatCNPJ = (value: string) => {
    const clean = value.replace(/\D/g, '');
    return clean.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  };

  const handleSearch = () => {
    const clean = searchCNPJ.replace(/\D/g, '');

    if (!clean) {
      setError("Digite um CNPJ válido");
      return;
    }

    setLoading(true);
    setError('');

    setTimeout(() => {
      const result = mockData[clean];

      if (result) {
        setData(result);
      } else {
        setData(null);
        setError("Nenhum dado encontrado");
      }

      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* NAV */}
      <nav className="flex justify-between items-center px-6 py-5 bg-white border-b">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
          <Building2 className="w-5 h-5 text-blue-600" />
          <h1 className="font-bold text-lg">MagnaFlow</h1>
        </div>

        <Button onClick={() => navigate("/Landing")}>
          Voltar
        </Button>
      </nav>

      <div className="max-w-6xl mx-auto p-8">

        <h2 className="text-2xl font-bold mb-6">
          Controle de Equipamentos
        </h2>

        {/* SEARCH */}
        <div className="flex gap-3 mb-6">
          <Input
            value={searchCNPJ}
            onChange={(e) => setSearchCNPJ(formatCNPJ(e.target.value))}
            placeholder="Digite o CNPJ do hospital"
          />
          <Button onClick={handleSearch} disabled={loading}>
            {loading ? <Loader2 className="animate-spin w-4 h-4" /> : "Buscar"}
          </Button>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            <AlertCircle className="inline w-4 h-4 mr-2" />
            {error}
          </div>
        )}

        <AnimatePresence>
          {data && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

              <h3 className="text-lg font-semibold mb-6">
                {data.client}
              </h3>

              <div className="space-y-6">

                {data.representatives.map((rep: any) => (
                  <Card key={rep.id}>

                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <User className="w-5 h-5 text-blue-600" />
                        {rep.name}
                      </CardTitle>
                    </CardHeader>

                    <CardContent>

                      <div className="grid md:grid-cols-2 gap-4">

                        {rep.equipments.map((eq: any) => (
                          <motion.div
  key={eq.id}
  onClick={() => navigate(`/representantes/equipamento/${eq.id}`)}
  className="p-4 bg-white rounded-lg border shadow-sm cursor-pointer hover:scale-105 transition"
>
                          
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-semibold flex items-center gap-2">
                                <Wrench className="w-4 h-4" />
                                {eq.name}
                              </span>

                              <span className={`text-xs px-2 py-1 rounded ${statusStyle[eq.status]}`}>
                                {statusLabel[eq.status]}
                              </span>
                            </div>

                            <div className="text-sm text-gray-600 flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              Última manutenção: {eq.lastMaintenance}
                            </div>

                          </motion.div>
                        ))}

                      </div>

                    </CardContent>

                  </Card>
                ))}

              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}