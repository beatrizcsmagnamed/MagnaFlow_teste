import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Wrench, AlertTriangle, Package, Star, MessageSquare } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import DashboardNav from "@/components/DashboardNav";
import MaintenanceSteps from "@/components/MaintenanceSteps";
import { equipments as initialEquipments, Equipment } from "@/data/mockData";

type Status = "em_dia" | "em_manutencao" | "precisa_manutencao";

const statusConfig: Record<Status, { label: string; icon: React.ComponentType<{ className?: string }>; color: string }> = {
  em_dia: { label: "Em Dia", icon: CheckCircle2, color: "bg-success text-success-foreground" },
  em_manutencao: { label: "Em Manutenção", icon: Wrench, color: "bg-warning text-warning-foreground" },
  precisa_manutencao: { label: "Precisa de Manutenção", icon: AlertTriangle, color: "bg-destructive text-destructive-foreground" },
};

const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } };

const RatingCard = ({ onSubmit }: { onSubmit: (rating: number, comment: string) => void }) => {
  const [hover, setHover] = useState(0);
  const [selected, setSelected] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (selected > 0) {
      onSubmit(selected, comment);
      setSelected(0);
      setComment("");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-br from-muted/30 to-muted/10 backdrop-blur-sm rounded-2xl p-6 lg:p-8 space-y-4 shadow-xl border border-muted/50"
    >
      <div className="text-center space-y-2">
        <Package className="w-12 h-12 mx-auto text-primary opacity-75" />
        <p className="text-sm font-semibold text-foreground">✅ Manutenção Concluída!</p>
        <p className="text-xs text-muted-foreground">Avalie o serviço realizado</p>
      </div>
      
      <div className="flex justify-center gap-1.5 p-4 bg-background/50 rounded-xl">
        {[1, 2, 3, 4, 5].map((star) => (
          <motion.button
            key={star}
            onClick={() => setSelected(star)}
            whileHover={{ scale: 1.3 }}
            className="p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <Star
              className={`w-7 h-7 lg:w-8 lg:h-8 transition-all duration-200 ${
                star <= (hover || selected) 
                  ? "fill-warning text-warning shadow-lg shadow-warning/25" 
                  : "text-muted-foreground/40 hover:text-warning/50"
              }`}
              onMouseEnter={() => setHover(star)}
            />
          </motion.button>
        ))}
      </div>
      
      <Textarea
        placeholder="Deixe seu feedback sobre o serviço (opcional)..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="resize-none text-sm min-h-[70px] bg-background/50 border-muted/50 focus-visible:ring-primary"
      />
      
      <Button
        onClick={handleSubmit}
        disabled={selected === 0}
        size="sm"
        className="w-full font-display tracking-wide shadow-lg hover:shadow-xl"
      >
        ✨ Confirmar Avaliação
      </Button>
    </motion.div>
  );
};

const Dashboard = () => {
  const [allEquipments, setAllEquipments] = useState<Equipment[]>(() => {
    const now = new Date();
    return initialEquipments.map((eq) => {
      const diffMs = now.getTime() - eq.lastMaintenance.getTime();
      const diffYears = diffMs / (1000 * 60 * 60 * 24 * 365);
      if (diffYears > 1 && eq.status !== "em_manutencao") {
        return { ...eq, status: "precisa_manutencao" as const };
      }
      return eq;
    });
  });

  const handleRate = (id: string, rating: number, comment: string) => {
    setAllEquipments((prev) =>
      prev.map((eq) =>
        eq.id === id
          ? { 
              ...eq, 
              status: "em_dia" as const, 
              maintenanceStep: undefined, // ✅ Reset do step
              rating, 
              comment: comment || undefined, 
              lastMaintenance: new Date() 
            }
          : eq
      )
    );
  };

  const groups = {
    em_dia: allEquipments.filter((e) => e.status === "em_dia"),
    em_manutencao: allEquipments.filter((e) => e.status === "em_manutencao" && e.maintenanceStep !== "aguardando_coleta"),
    aguardando_avaliacao: allEquipments.filter((e) => e.status === "em_manutencao" && e.maintenanceStep === "aguardando_coleta"),
    precisa_manutencao: allEquipments.filter((e) => e.status === "precisa_manutencao"),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-blue-50/30">
      <DashboardNav />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        
        {/* 🎯 Summary Cards */}
        <motion.section variants={container} initial="hidden" animate="show">
          <motion.div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6" variants={container}>
            {[
              { count: groups.em_dia.length, label: "Em Dia", icon: CheckCircle2, color: "bg-success shadow-success/20" },
              { count: groups.em_manutencao.length, label: "Em Manutenção", icon: Wrench, color: "bg-warning shadow-warning/20" },
              { count: groups.aguardando_avaliacao.length, label: "Aguardando Avaliação", icon: Package, color: "bg-primary shadow-primary/20" },
              { count: groups.precisa_manutencao.length, label: "Precisa Manutenção", icon: AlertTriangle, color: "bg-destructive shadow-destructive/20" },
            ].map((cfg, i) => {
              const Icon = cfg.icon;
              return (
                <motion.div key={i} variants={item} whileHover={{ scale: 1.05 }}>
                  <Card className="group shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border-0 bg-gradient-to-br from-card to-white/50 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${cfg.color}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="text-right">
                          <p className="text-3xl lg:text-4xl font-bold font-display">{cfg.count}</p>
                          <p className="text-xs uppercase tracking-wider font-medium text-muted-foreground group-hover:text-foreground transition-colors">{cfg.label}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.section>

        {/* Sections */}
        {groups.em_dia.length > 0 && (
          <Section icon={CheckCircle2} title="Equipamentos em Dia" count={groups.em_dia.length} color="from-success/10 to-emerald-50">
            {groups.em_dia.map((eq, i) => (
              <EquipmentCard key={eq.id} equipment={eq} index={i} />
            ))}
          </Section>
        )}

        {groups.em_manutencao.length > 0 && (
          <Section icon={Wrench} title="Em Manutenção" count={groups.em_manutencao.length} color="from-warning/10 to-amber-50">
            {groups.em_manutencao.map((eq, i) => (
              <EquipmentCard key={eq.id} equipment={eq} index={i} />
            ))}
          </Section>
        )}

        {groups.aguardando_avaliacao.length > 0 && (
          <Section icon={Package} title="Finalizados — Aguardando sua Avaliação" count={groups.aguardando_avaliacao.length} color="from-primary/10 to-blue-50">
            {groups.aguardando_avaliacao.map((eq, i) => (
              <motion.div key={eq.id} variants={item}>
                <Card className="shadow-2xl ring-2 ring-primary/30 border-0 bg-gradient-to-br from-primary/5 to-blue-50/50 backdrop-blur-sm">
                  <CardContent className="p-6 lg:p-8 space-y-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl lg:text-2xl font-display font-bold text-foreground">{eq.name}</h3>
                      </div>
                      <Badge variant="default" className="bg-gradient-to-r from-primary to-blue-600 text-primary-foreground shadow-lg px-3 py-1">
                        ✅ Concluído
                      </Badge>
                    </div>
                    {eq.maintenanceStep && <MaintenanceSteps currentStep={eq.maintenanceStep} />}
                    <RatingCard onSubmit={(r, c) => handleRate(eq.id, r, c)} />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Section>
        )}

        {groups.precisa_manutencao.length > 0 && (
          <Section icon={AlertTriangle} title=" Precisa de Manutenção Urgente" count={groups.precisa_manutencao.length} color="from-destructive/5 to-red-50">
            {groups.precisa_manutencao.map((eq, i) => (
              <EquipmentCard key={eq.id} equipment={eq} index={i} isCritical />
            ))}
          </Section>
        )}
      </main>
    </div>
  );
};

// Componentes auxiliares
const Section = ({ 
  icon: Icon, 
  title, 
  count, 
  color, 
  children 
}: { 
  icon: React.ComponentType<{ className?: string }>; 
  title: string; 
  count: number; 
  color: string;
  children: React.ReactNode 
}) => (
  <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
    <div className="flex items-center gap-3 mb-8 lg:mb-12">
      <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-lg">
        <Icon className="w-6 h-6 text-primary-foreground" />
      </div>
      <div>
        <h2 className="text-2xl lg:text-3xl font-display font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
          {title}
        </h2>
        <Badge variant="secondary" className="mt-1 text-sm lg:text-base px-3 py-1">
          {count} equipamento(s)
        </Badge>
      </div>
    </div>
    <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={container} initial="hidden" animate="show">
      {children}
    </motion.div>
  </motion.section>
);

const EquipmentCard = ({ equipment, index, isCritical = false }: { equipment: Equipment; index: number; isCritical?: boolean }) => (
  <motion.div variants={item} whileHover={{ scale: 1.02 }}>
    <Card className={`shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border-0 ${
  isCritical 
    ? 'bg-gradient-to-br from-destructive/5 to-red-50/50 ring-2 ring-destructive/30 backdrop-blur-sm' 
    : 'bg-gradient-to-br from-card to-white/50 backdrop-blur-sm'
}`}>
      <CardContent className="p-6 space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h3 className="text-lg lg:text-xl font-display font-bold text-foreground line-clamp-1">
             {equipment.name}
            </h3>

            <p className="text-sm text-muted-foreground">
                NS: <span className="font-mono text-primary font-semibold">{equipment.NS}</span>
            </p>
          </div>
          <Badge 
            className={`text-xs px-3 py-1 font-semibold shadow-md ${
              equipment.status === 'em_dia' 
                ? 'bg-success shadow-success/25' 
                : equipment.status === 'em_manutencao'
                ? 'bg-warning shadow-warning/25'
                : 'bg-destructive shadow-destructive/25 animate-pulse'
            }`}
          >
            {equipment.status === 'precisa_manutencao' ? 'URGENTE' : statusConfig[equipment.status].label}
          </Badge>
        </div>
        
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Última manutenção:</span>
            <span className="font-mono text-foreground font-semibold">
              {equipment.lastMaintenance.toLocaleDateString("pt-BR", { 
                day: '2-digit', 
                month: '2-digit', 
                year: 'numeric' 
              })}
            </span>
          </div>
          
          {equipment.rating && (
            <div className="flex items-center gap-2 pt-2">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= equipment.rating! ? "fill-warning text-warning" : "text-muted-foreground/40"}`} />
                ))}
              </div>
              {equipment.comment && (
                <p className="text-xs text-muted-foreground italic line-clamp-1 ml-2">
                  "{equipment.comment}"
                </p>
              )}
            </div>
          )}
          
          
          {equipment.maintenanceStep && (
            <MaintenanceSteps currentStep={equipment.maintenanceStep} />
          )}
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

export default Dashboard;