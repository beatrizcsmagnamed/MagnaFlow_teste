import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function RepreHistorico() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">
        Histórico do Equipamento
      </h1>

      <p>ID: {id}</p>

      <Button onClick={() => navigate(-1)}>
        Voltar
      </Button>
    </div>
  );
}