import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LogIn, BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 flex flex-col relative overflow-hidden">
      {/* Interactive Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Dynamic gradient background */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "linear-gradient(45deg, rgba(15, 23, 42, 1), rgba(30, 58, 138, 1), rgba(15, 23, 42, 1))",
              "linear-gradient(180deg, rgba(30, 58, 138, 1), rgba(59, 130, 246, 0.2), rgba(15, 23, 42, 1))",
              "linear-gradient(270deg, rgba(15, 23, 42, 1), rgba(30, 58, 138, 1), rgba(59, 130, 246, 0.15))",
              "linear-gradient(45deg, rgba(15, 23, 42, 1), rgba(30, 58, 138, 1), rgba(15, 23, 42, 1))",
            ],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Animated mesh particles network */}
        <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: "none" }}>
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Dynamic connecting lines between particles */}
          {[...Array(8)].map((_, i) => {
            const startX = 10 + (i % 4) * 30;
            const startY = 15 + Math.floor(i / 4) * 50;
            const nextX = (startX + 20) % 100;
            const nextY = (startY + 25) % 100;

            return (
              <motion.line
                key={`line-${i}`}
                x1={`${startX}%`}
                y1={`${startY}%`}
                x2={`${nextX}%`}
                y2={`${nextY}%`}
                stroke="rgba(59, 130, 246, 0.2)"
                strokeWidth="1.5"
                animate={{
                  opacity: [0.1, 0.4, 0.1],
                  strokeWidth: [1.5, 2.5, 1.5],
                }}
                transition={{
                  duration: 6 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.2,
                }}
              />
            );
          })}

          {/* Animated particle nodes */}
          {[...Array(12)].map((_, i) => (
            <motion.circle
              key={`node-${i}`}
              cx={`${10 + (i % 4) * 30}%`}
              cy={`${15 + Math.floor(i / 4) * 50}%`}
              r="2.5"
              fill="rgba(59, 130, 246, 0.6)"
              filter="url(#glow)"
              animate={{
                r: [2.5, 4, 2.5],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 4 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.15,
              }}
            />
          ))}
        </svg>

        {/* Large animated orbs in background */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`orb-${i}`}
            className="absolute rounded-full blur-3xl"
            style={{
              width: 200 + i * 100,
              height: 200 + i * 100,
              background: `radial-gradient(circle, rgba(59, 130, 246, ${0.1 - i * 0.02}), transparent)`,
              left: `${20 + i * 20}%`,
              top: `${10 + (i % 2) * 30}%`,
            }}
            animate={{
              x: [0, Math.cos(i * Math.PI / 2) * 100, 0],
              y: [0, Math.sin(i * Math.PI / 2) * 100, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 20 + i * 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}

        {/* Floating debris particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={`debris-${i}`}
            className="absolute rounded-full"
            style={{
              width: 1 + Math.random() * 2,
              height: 1 + Math.random() * 2,
              background: `rgba(59, 130, 246, ${0.3 + Math.random() * 0.5})`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -300 - Math.random() * 200, 0],
              x: [0, (Math.random() - 0.5) * 200, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Header / Navigation */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 px-4 sm:px-6 lg:px-8 py-6"
      >
        <div className="max-w-7xl mx-auto flex justify-end">
          <nav className="flex gap-6 text-white/60 text-sm font-light">
            <motion.div whileHover={{ color: "rgba(255, 255, 255, 1)" }}>
              <Link to="/contato" className="hover:text-white transition-colors duration-300">
                Fale Conosco
              </Link>
            </motion.div>
            <span>•</span>
            <motion.div whileHover={{ color: "rgba(255, 255, 255, 1)" }}>
              <Link to="/login-funcionario" className="hover:text-white transition-colors duration-300">
                Área Interna
              </Link>
            </motion.div>
            <span>•</span>
            <motion.div whileHover={{ color: "rgba(255, 255, 255, 1)" }}>
              <a href="http://magnamed/Magnamed/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-300">
                Saiba Mais
              </a>
            </motion.div>
          </nav>
        </div>
      </motion.header>

      {/* Main Content - Two Column Layout */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Left Side - Logo/Brand */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-left"
          >
            <motion.div
              animate={{
                textShadow: [
                  "0 0 20px rgba(59, 130, 246, 0.3)",
                  "0 0 40px rgba(59, 130, 246, 0.5)",
                  "0 0 20px rgba(59, 130, 246, 0.3)",
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
                Magna<span className="text-blue-400">Flow</span>
              </h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base md:text-lg text-white/70 font-light leading-relaxed max-w-md"
            >
              Inovação inteligente em equipamentos médicos. 
              Tecnologia avançada para transformar a saúde.
            </motion.p>
          </motion.div>

          {/* Right Side - Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col gap-6 justify-center items-start md:items-center"
          >
            <motion.div
              whileHover={{ scale: 1.08, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <Button
                asChild
                className="w-full sm:w-auto px-10 py-7 bg-white text-blue-900 hover:bg-slate-100 font-semibold text-base rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 inline-flex items-center justify-center gap-3 group"
              >
                <Link to="/catalogo">
                  <BookOpen className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Ver Catálogo
                </Link>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.08, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <Button
                asChild
                className="w-full sm:w-auto px-10 py-7 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 inline-flex items-center justify-center gap-3 group"
              >
                <Link to="/login">
                  <LogIn className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Login Cliente
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom glow effect */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-blue-950/80 to-transparent z-5" />
    </div>
  );
};

export default Landing;
