import { useState } from "react";
import ListaSolicitacoes from "./components/ListaSolicitacoes";
import SolicitacaoForm from "./components/SolicitacaoForm";

export default function App() {
  const [telaAtiva, setTelaAtiva] = useState("lista");

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        {/* TODO: controlar qual tela está ativa com useState */}

        {telaAtiva === "lista" ? (
          <ListaSolicitacoes onNovaSolicitacao={() => setTelaAtiva("nova")} />
        ) : (
          <SolicitacaoForm onVoltar={() => setTelaAtiva("lista")} />
        )}
      </div>
    </div>
  );
}