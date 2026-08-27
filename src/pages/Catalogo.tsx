import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Wind, Gauge, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DashboardNav from "@/components/DashboardNav";
import { catalogProducts } from "@/data/mockData";

type CategoryKey = "fleximag" | "oxymag" | "ventmeter" | "digivent";

interface Category {
  key: CategoryKey;
  label: string;
  icon: React.ComponentType<any>; // Aceita qualquer prop
  description: string;
}

const categories: Category[] = [
  { key: "fleximag", label: "Fleximag", icon: Zap, description: "Medidores Eletromagnéticos" },
  { key: "oxymag", label: "Oxymag", icon: Wind, description: "Analisadores de Oxigênio" },
  { key: "ventmeter", label: "Ventmeter", icon: Gauge, description: "Medidores de Ventilação" },
  { key: "digivent", label: "Digivent", icon: ArrowRight, description: "Sistemas Digitais de Ventilação" },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } }
};

const Catalog = () => {
  const [active, setActive] = useState<CategoryKey | null>(null);

  const filteredProducts = useMemo(() => {
    if (!active) return [];
    return catalogProducts.filter(p => p.category === active);
  }, [active]);

  const getCategoryEmoji = useCallback((category: CategoryKey) => {
    const emojis: Record<CategoryKey, string> = {
      fleximag: "⚡",
      oxymag: "🌬️",
      ventmeter: "📊",
      digivent: "💻"
    };
    return emojis[category] || "🔧";
  }, []);

  const handleCategoryClick = useCallback((categoryKey: CategoryKey) => {
    setActive(active === categoryKey ? null : categoryKey);
  }, [active]);

  const activeCategory = useMemo(() => 
    categories.find(c => c.key === active), [active]
  );

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />
      <main className="container mx-auto px-4 py-12 lg:py-16 space-y-12">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="text-center max-w-2xl mx-auto"
        >
          <h1 className="text-4xl lg:text-5xl font-bold font-display mb-4 bg-gradient-to-r from-foreground via-primary to-primary-foreground bg-clip-text text-transparent">
            Catálogo Completo
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Explore nossas linhas de produtos de alta precisão.
          </p>
        </motion.div>

        {/* Category buttons */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16" 
          variants={containerVariants} 
          initial="hidden" 
          animate="show"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = active === category.key;
            
            return (
              <motion.div key={category.key} variants={itemVariants}>
                <Card
                  className={`group cursor-pointer transition-all duration-300 overflow-hidden h-full ${
                    isActive
                      ? "ring-4 ring-primary/20 shadow-2xl border-primary/50 bg-primary/5"
                      : "shadow-lg hover:shadow-2xl hover:-translate-y-1 hover:border-primary/30"
                  }`}
                  onClick={() => handleCategoryClick(category.key)}
                >
                  <CardContent className="flex flex-col items-center gap-4 p-6 pb-6 h-full">
                    <motion.div
                      className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-110"
                          : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary group-hover:scale-105"
                      }`}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Icon className="w-8 h-8" />
                    </motion.div>
                    <div className="text-center">
                      <p className="font-display font-bold text-lg group-hover:text-primary transition-colors">
                        {category.label}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                        {category.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Products */}
        <AnimatePresence mode="wait">
          {active && (
            <motion.section
              key={`products-${active}`}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="flex items-center gap-3 mb-8"
              >
                <span className="text-2xl">{getCategoryEmoji(active)}</span>
                <h2 className="text-2xl lg:text-3xl font-display font-bold">
                  {activeCategory?.label} — Modelos Disponíveis
                </h2>
              </motion.div>

              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" 
                variants={containerVariants} 
                initial="hidden" 
                animate="show"
              >
                {filteredProducts.map((product) => (
                  <motion.div key={product.id} variants={itemVariants} layout>
                    <Card className="group shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden h-full border-0 bg-card hover:bg-card/80">
                      <div className="h-48 lg:h-52 flex items-center justify-center relative overflow-hidden bg-muted/50">
                        {product.image ? (
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="object-contain h-full w-full" 
                          />
                        ) : (
                          <>
                            <div className="text-5xl lg:text-6xl font-display font-black text-muted-foreground/10 absolute inset-0 flex items-center justify-center">
                              {getCategoryEmoji(product.category as CategoryKey)}
                            </div>
                            <div className="text-4xl font-display font-bold text-primary/30 z-10">
                              {product.name.split(" ")[0]}
                            </div>
                          </>
                        )}
                      </div>
                      <CardContent className="p-6 space-y-3 pt-0">
                        <h3 className="font-display font-semibold text-xl leading-tight group-hover:text-primary transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 h-12">
                          {product.description}
                        </p>
                        <Button
                          asChild
                          className="w-full mt-4 font-display font-medium group-hover:scale-[1.02] transition-all"
                          size="sm"
                        >
                          <a 
                            href={product.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            Saiba mais 
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {!active && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="text-center py-24 px-8 max-w-md mx-auto"
          >
            <div className="w-24 h-24 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Zap className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-2 text-muted-foreground">
              Escolha uma categoria
            </h3>
            <p className="text-muted-foreground/80 text-sm leading-relaxed max-w-sm mx-auto">
              Clique em qualquer categoria acima para explorar nossos produtos de alta precisão.
            </p>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Catalog;