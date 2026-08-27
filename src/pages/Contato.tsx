import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Mail, HeartPulse, User, Briefcase, Monitor, Wrench, Copy, Check } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const navigate = useNavigate();
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const contactAreas = [
    {
      id: 1,
      title: "Gerente de Serviços",
      name: "Gilmar V. Bernardi",
      phone: "(11) 99999-9999",
      email: "gilmar.bernardi@magnamed.com.br",
      icon: User,
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-600"
    },
    {
      id: 2,
      title: "Assistente Técnico",
      name: "Luiz H. Santos",
      phone: "(11) 98888-8888",
      email: "magnaservice@magnamed.com.br",
      icon: Monitor,
      color: "from-emerald-500 to-teal-600",
      bgColor: "bg-blue-400"
    },
    {
      id: 3,
      title: "Supervisor de Assistencia Tecnica",
      name: "Lucas S. Gualberto",
      phone: "(11) 97777-7777",
      email: "lucas.gualberto@magnamed.com.br",
      icon: Wrench,
      color: "from-orange-500 to-amber-600",
      bgColor: "bg-blue-300"
    },
    {
      id: 4,
      title: "Auxiliar Administrativo",
      name: "Adla Ludimilla",
      phone: "(11) 96666-6666",
      email: "magnaservice@magnamed.com.br",
      icon: Briefcase,
      color: "from-purple-500 to-violet-600",
      bgColor: "bg-blue-400"
    },
    {
      id: 5,
      title: "Assistente de Vendas • Comercial",
      name: "Luana N. Antunes",
      phone: "(11) 95555-5555",
      email: "luana.antunes@magnamed.com.br",
      icon: Briefcase,
      color: "from-rose-500 to-pink-600",
      bgColor: "bg-blue-600"
    }
  ];

  const handleCopy = async (area: typeof contactAreas[number]) => {
    try {
      await navigator.clipboard.writeText(
        `${area.name}\n${area.phone}\n${area.email}`
      );
      setCopiedId(area.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Erro ao copiar:', err);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-white via-blue-50 to-indigo-50 text-slate-900">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-6 lg:px-10 py-6 bg-white/90 backdrop-blur-xl border-b border-slate-200/50 shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigate("/")}>
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
            <HeartPulse className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold tracking-[2px] bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            MagnaFlow
          </h1>
        </div>

        <div className="hidden lg:flex gap-8">
          <button 
  onClick={() => navigate("/catalogo")} 
  className="text-lg font-medium hover:text-blue-600 transition-all duration-200 hover:scale-105"
>
  Catálogo
</button>
          <button className="text-lg font-medium text-blue-600 border-b-2 border-blue-600 pb-1 hover:scale-105 transition-all duration-200">
            Contato
          </button>
        </div>
      </nav>

      {/* CONTEÚDO */}
      <div className="px-6 lg:px-38 py-16 lg:py-24">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl lg:text-4xl font-bold mb-9 text-center mb-20"
        >
          Nossos Especialistas
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 lg:gap-8">
          {contactAreas.map((area, index) => {
            const Icon = area.icon;
            const isCopied = copiedId === area.id;

            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className={`group rounded-3xl p-6 lg:p-8 border border-slate-200/50 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-3 transition-all duration-500 ${area.bgColor} backdrop-blur-sm`}
                whileHover={{ scale: 1.03 }}
              >
                {/* Ícone */}
                <motion.div 
                  className={`w-16 h-16 lg:w-20 lg:h-20 rounded-2xl flex items-center justify-center mb-6 shadow-xl ${area.color} shadow-${area.color.split('-')[1]}-500/25`}
                  initial={{ rotate: 0, scale: 1 }}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon className="w-8 h-8 lg:w-10 lg:h-10 text-white drop-shadow-lg" />
                </motion.div>

                <h3 className="text-xl lg:text-2xl font-bold mb-3 text-slate-900 group-hover:text-primary transition-colors">{area.title}</h3>
                <p className="text-lg lg:text-xl font-semibold text-slate-700 mb-6">{area.name}</p>

                <div className="space-y-4 text-sm lg:text-base mb-8">
                  <div className="flex items-center gap-3 p-3 lg:p-4 bg-white/60 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-md transition-all">
                    <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-emerald-600" />
                    </div>
                    <span className="font-medium break-all">{area.phone}</span>
                  </div>

                  <div className="flex items-center gap-3 p-3 lg:p-4 bg-white/60 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-md transition-all">
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="font-medium break-all">{area.email}</span>
                  </div>
                </div>

                {/* BOTÃO */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    onClick={() => handleCopy(area)}
                    className={`w-full bg-gradient-to-r ${
                      isCopied 
                        ? 'from-emerald-500 to-emerald-600 shadow-emerald-500/25' 
                        : 'from-white to-slate-50 border border-slate-200 shadow-sm hover:shadow-md'
                    } text-slate-700 font-semibold shadow-lg transition-all duration-300 hover:scale-[1.02]`}
                    size="lg"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-5 h-5 mr-2" />
                        Copiado com sucesso!
                      </>
                    ) : (
                      <>
                        <Copy className="w-5 h-5 mr-2" />
                        Copiar contato
                      </>
                    )}
                  </Button>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}