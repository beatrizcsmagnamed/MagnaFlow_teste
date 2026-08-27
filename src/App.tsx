import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import LoginFuncionario from "./pages/LoginFuncionario";
import Dashboard from "./pages/Dashboard";
import Contact from "./pages/Contato";
import Catalog from "./pages/Catalogo";
import BaseInterna from "./pages/BaseInterna";
import CadastroCliente from "./pages/CadastroCliente";
import Representantes from "./pages/representantes";
import RepreHistorico from "./pages/RepreHistorico";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter>
          <Toaster />
          <Sonner />

          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/login-funcionario" element={<LoginFuncionario />} />
            <Route path="/dashboard" element={
              <ProtectedRoute authType="client">
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/contato" element={<Contact />} />
            <Route path="/catalogo" element={<Catalog />} />
            <Route path="/baseinterna" element={
              <ProtectedRoute>
                <BaseInterna />
              </ProtectedRoute>
            } />
            <Route path="/cadastro-cliente" element={
              <ProtectedRoute>
                <CadastroCliente />
              </ProtectedRoute>
            } />
            <Route path="/representantes" element={<Representantes />} />
            <Route path="/representantes/equipamento/:id" element={<RepreHistorico />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;