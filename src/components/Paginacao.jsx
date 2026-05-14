export default function Paginacao() {
  return (
    <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm md:flex-row">
      {/* TODO: implementar paginação — exibir apenas 5 itens por página */}

      <button className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 md:w-auto">
        Anterior
      </button>

      <span className="text-sm text-gray-500">Página 1 de 3</span>

      <button className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 md:w-auto">
        Próxima
      </button>
    </div>
  );
}