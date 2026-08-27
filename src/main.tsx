import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Função para exibir erros de forma visível
const showError = (title: string, message: any) => {
  const root = document.getElementById("root");
  if (root) {
    const errorHtml = `
      <div style="padding: 40px; font-family: monospace; color: red; background: #fff3cd; border: 2px solid red; margin: 20px;">
        <h2 style="color: darkred; margin-top: 0;">${title}</h2>
        <pre style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">${
          message?.message || message?.toString() || String(message)
        }</pre>
        <p style="color: #666; margin-bottom: 0;">Verifique o console do navegador para mais detalhes.</p>
      </div>
    `;
    root.innerHTML = errorHtml;
  }
};

// Error handling para capturar erros não tratados
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
  showError('❌ Erro na Aplicação', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled rejection:', event.reason);
  showError('❌ Erro Não Tratado', event.reason);
});

// Log para confirmar que o arquivo está carregando
console.log('🚀 Iniciando aplicação MagnaFlow...');

try {
  const container = document.getElementById("root");
  if (!container) {
    throw new Error("Elemento 'root' não encontrado no HTML");
  }
  console.log('✅ Container encontrado');
  createRoot(container).render(<App />);
  console.log('✅ App renderizado com sucesso');
} catch (error) {
  console.error('Erro fatal:', error);
  showError('❌ Erro Fatal na Renderização', error);
}
