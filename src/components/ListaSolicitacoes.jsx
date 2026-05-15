import React from "react";
import ItemSolicitacao from "./ItemSolicitacao.jsx";
import Paginacao from "./Paginacao.jsx";
import { Search } from "lucide-react";
import { Filter } from "lucide-react";
import Dropdown from "./Drop.jsx";

export default function ListaSolicitacoes({ onNovaSolicitacao }) {
  const [search, setSearch] = React.useState("");
  const [status, setStatus] = React.useState("");

  const [solicitacoes] = React.useState([
    {
      titulo: "Almoço com cliente",
      categoria: "Alimentação",
      valor: "R$ 150,00",
      data: "12/05/2025",
      status: "Pendente",
    },
    {
      titulo: "Corrida de aplicativo",
      categoria: "Transporte",
      valor: "R$ 45,00",
      data: "10/05/2025",
      status: "Aprovado",
    },
    {
      titulo: "Hotel evento",
      categoria: "Hospedagem",
      valor: "R$ 620,00",
      data: "08/05/2025",
      status: "Recusado",
    },
    {
      titulo: "Café reunião",
      categoria: "Alimentação",
      valor: "R$ 35,00",
      data: "06/05/2025",
      status: "Pendente",
    },
    {
      titulo: "Passagem ônibus",
      categoria: "Transporte",
      valor: "R$ 80,00",
      data: "05/05/2025",
      status: "Aprovado",
    },
  ]);

  const solicitacoesFiltradas = solicitacoes.filter((item) => {
    const matchTitulo = item.titulo
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchStatus =
      status === "" || item.status === status;

    return matchTitulo && matchStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reembolsos</h1>

          <p className="mt-1 text-gray-500">
            Gerencie suas solicitações de reembolso
          </p>
        </div>

        <button
          onClick={onNovaSolicitacao}
          className="rounded-md bg-blue-600 px-5 py-3 font-medium text-white shadow-sm transition hover:bg-blue-700"
        >
          Nova solicitação
        </button>
      </div>

      <div className="relative flex gap-3">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Buscar por título..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
       {/* <Filter size={18} 
       
       /> */}
       <Dropdown
        status={status}
        setStatus={setStatus}
      />

        {/* TODO: filtrar solicitações pelo título digitado */}
      </div>

      <div className="space-y-4">
        {solicitacoesFiltradas.map((item, index) => (
          <ItemSolicitacao key={index} {...item} />
        ))}
      </div>


      <Paginacao />
    </div>
  );
}