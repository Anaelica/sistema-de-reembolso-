import { Paperclip } from "lucide-react";

export default function ItemSolicitacao({
  titulo,
  categoria,
  valor,
  data,
  status,
}) {
  const statusClasses = {
    Pendente: "bg-yellow-100 text-yellow-700",
    Aprovado: "bg-green-100 text-green-700",
    Recusado: "bg-red-100 text-red-700",
  };

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md">
      {/* TODO: status pode ser 'pendente', 'aprovado' ou 'recusado' */}

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-gray-800">{titulo}</h2>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
              {categoria}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <span>{data}</span>

            <div className="flex items-center gap-1">
              <Paperclip size={16} />
              <span>Comprovante anexado</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">
          <span className="text-lg font-bold text-gray-900">{valor}</span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              statusClasses[status]
            }`}
          >
            {status}
          </span>
        </div>
      </div>
    </div>
  );
}