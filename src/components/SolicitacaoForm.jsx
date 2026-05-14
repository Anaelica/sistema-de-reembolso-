import { Upload, ArrowLeft } from "lucide-react";

export default function SolicitacaoForm({ onVoltar }) {
  return (
    <div className="mx-auto max-w-3xl">
      <button
        onClick={onVoltar}
        className="mb-6 flex items-center gap-2 text-sm font-medium text-blue-600 transition hover:text-blue-700"
      >
        <ArrowLeft size={18} />
        Voltar
      </button>

      <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Nova Solicitação
          </h1>

          <p className="mt-2 text-gray-500">
            Preencha os dados para enviar uma nova solicitação de reembolso.
          </p>
        </div>

        <form className="space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Título
            </label>

            <input
              type="text"
              placeholder="Digite o título da solicitação"
              className="w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Valor (R$)
            </label>

            <input
              type="number"
              placeholder="0,00"
              className="w-full rounded-2xl border border-red-400 px-4 py-3 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
            />

            <p className="mt-2 text-sm text-red-500">
              O valor informado é obrigatório.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Categoria
            </label>

            <select className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
              <option>Alimentação</option>
              <option>Transporte</option>
              <option>Hospedagem</option>
              <option>Outros</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Descrição
            </label>

            <textarea
              rows="5"
              placeholder="Descreva os detalhes da solicitação..."
              className="w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Anexar comprovante
            </label>

            <div className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center transition hover:border-blue-400 hover:bg-blue-50">
              <Upload size={40} className="mb-3 text-gray-400" />

              <p className="font-medium text-gray-700">
                Clique ou arraste o arquivo aqui
              </p>

              <span className="mt-1 text-sm text-gray-500">
                (JPG, PNG ou PDF)
              </span>

              {/* TODO: capturar arquivo selecionado e exibir o nome */}
            </div>

            <div className="mt-3 rounded-xl bg-gray-100 p-3 text-sm text-gray-500">
              Nenhum arquivo selecionado
            </div>
          </div>

          <button
            type="button"
            className="w-full rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Enviar solicitação
          </button>

          {/* TODO: salvar nova solicitação no estado global */}
        </form>
      </div>
    </div>
  );
}