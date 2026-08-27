import { useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { LogIn, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [cnpj, setCnpj] = useState("");
  const [password, setPassword] = useState("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const redirectTo = searchParams.get("redirectTo") ?? "/dashboard";

  // ✅ VALIDAÇÃO CNPJ
  const isCnpjValido = (cnpj: string) => {
    const numeros = cnpj.replace(/\D/g, "");
    return numeros.length === 14;
  };

  // ✅ ÚNICO HANDLELOGIN
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isCnpjValido(cnpj)) {
      toast({
        title: "CNPJ inválido",
        description: "Digite um CNPJ completo com 14 números.",
        variant: "destructive"
      });
      return;
    }

    if (!password) {
      toast({
        title: "Senha obrigatória",
        description: "Digite sua senha.",
        variant: "destructive"
      });
      return;
    }

    try {
      const response = await fetch("/api/login-cliente", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cnpj, senha: password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.erro || "Não foi possível entrar");
      }

      localStorage.setItem("isLogged", "true");
      localStorage.setItem("cliente", JSON.stringify(data.cliente));

      toast({
        title: "Login realizado!",
        description: "Bem-vindo ao MagnaFlow."
      });

      navigate(redirectTo);
    } catch (error) {
      toast({
        title: "Falha no login",
        description: error instanceof Error ? error.message : "Verifique suas credenciais.",
        variant: "destructive"
      });
    }
  };

  const formatarCnpj = (value: string) => {
  const numeros = value.replace(/\D/g, "");

  return numeros
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2")
    .slice(0, 18);
};

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4 relative">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Link to="/" className="inline-flex items-center gap-2 mb-6">
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </Link>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">
              Magna<span className="text-primary">Flow</span>
            </CardTitle>
            <CardDescription>Acesse sua conta</CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleLogin} className="space-y-5">

              <div>
                <Label>CNPJ</Label>
                <Input
                  type="text"
                  placeholder="00.000.000/0000-00"
                  value={cnpj}
                  onChange={(e) => setCnpj(formatarCnpj(e.target.value))}
                />
              </div>

              <div>
                <Label>Senha</Label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full">
                <LogIn className="w-4 h-4 mr-2" />
                Entrar
              </Button>

            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Login;