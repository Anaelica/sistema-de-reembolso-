import { useState } from "react";
import { Upload, ArrowLeft } from "lucide-react";
import ImageFilePreview from "./image-file";

export default function SolicitacaoForm({ onVoltar }) {
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("");
  const [fileType, setFileType] = useState(""); 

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
              className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Valor (R$)
            </label>

            <input
              type="number"
              placeholder="0,00"
              className="w-full rounded-md border border-red-400 px-4 py-3 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
            />

            <p className="mt-2 text-sm text-red-500">
              O valor informado é obrigatório.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Categoria
            </label>

            <select className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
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
              className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Anexar comprovante
            </label>

            {/* Anexando a imagem com Preview e o nome  */}
           <div className="relative overflow-hidden rounded-md border-2 border-dashed border-gray-300 bg-gray-50 transition hover:border-blue-400 hover:bg-blue-50">
              <input
                type="file"
                accept="image/*,.pdf"
                className="absolute inset-0 z-10 cursor-pointer opacity-0"
                onChange={(e) => {
                    const file = e.target.files[0];

                    if (file) {
                      setFileName(file.name);
                      setFileType(file.type);

                      const fileUrl = URL.createObjectURL(file);

                      setPreview(fileUrl);
                    }
                  }}
                />

             {preview ? (
                <div className="relative h-64 w-full overflow-hidden">
                  {fileType.includes("image") ? (
                    <img
                      src={preview}
                      alt="Preview"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3 bg-gray-100">
                      <div className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
                        PDF
                      </div>

                      <p className="max-w-62.5 text-center text-sm text-gray-600">
                        {fileName}
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();

                      setPreview(null);
                      setFileName("");
                      setFileType("");
                    }}
                    className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-black"
                  >
                    ×
                  </button>
                </div>
              ) : (
                <div className="p-8 text-center">
                  <Upload
                    size={40}
                    className="mx-auto mb-3 text-gray-400"
                  />

                  <p className="font-medium text-gray-700">
                    Clique ou arraste o arquivo aqui
                  </p>

                  <span className="mt-1 block text-sm text-gray-500">
                    (JPG, PNG OU PDF)
                  </span>
                </div>
              )}
            </div>

            {fileName && (
              <div className="mt-3 rounded-md border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-800 shadow-sm">
                {fileName}
              </div>
            )}
          </div>

          <button
            type="button"
            className="w-full rounded-md bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Enviar solicitação
          </button>
        </form>
      </div>
    </div>
  );
}