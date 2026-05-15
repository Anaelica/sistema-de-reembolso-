import { statusClasses } from "./ItemSolicitacao";

export default function Dropdown({ status, setStatus }) {
  return (
    <div className="w-full max-w-sm">
      <label className="mb-2 block text-sm font-medium text-gray-700">
        Filtrar status
      </label>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className={`w-full rounded-2xl border px-4 py-3 outline-none 
          
        `}
      >
        <option value="">Todos</option>
        <option value="Aprovado">Aprovado</option>
        <option value="Pendente">Pendente</option>
        <option value="Recusado">Recusado</option>
      </select>
    </div>
  );
}