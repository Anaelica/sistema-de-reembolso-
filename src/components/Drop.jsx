import { ChevronDown } from "lucide-react";

export default function Dropdown({ status, setStatus }) {
  return (
    <div className="w-96 sm:w-44 md:w-56">


      <div className="relative ">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full appearance-none rounded-xl border border-gray-300 bg-white px-4 py-3 pr-10 outline-none focus:border-gray-500"
          aria-placeholder="Filtre por Status"
        >
          <option value="">Todos</option>
          <option value="Aprovado">Aprovado</option>
          <option value="Pendente">Pendente</option>
          <option value="Recusado">Recusado</option>
        </select>

        <ChevronDown
          size={18}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
        />
      </div>
    </div>
  );
}