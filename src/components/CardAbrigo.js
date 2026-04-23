import { useState } from "react";
import axios from "axios";

export default function CardAbrigo({ abrigo, onAtualizar }) {
  const [confirmandoDelete, setConfirmandoDelete] = useState(false);
  const [excluindo, setExcluindo] = useState(false);

  const statusConfig = {
    aberto: {
      badge: "bg-emerald-100 text-emerald-700",
      icone: "✅",
      texto: "Aberto",
    },
    lotado: { badge: "bg-red-100 text-red-600", icone: "🚫", texto: "Lotado" },
    fechado: {
      badge: "bg-gray-100 text-gray-500",
      icone: "⛔",
      texto: "Fechado",
    },
  };

  const config = statusConfig[abrigo.status] || statusConfig.fechado;
  const pct = Math.min(
    100,
    Math.round(
      ((abrigo.capacidade_total - abrigo.vagas_disponiveis) /
        abrigo.capacidade_total) *
        100,
    ),
  );
  const barColor =
    pct >= 90 ? "bg-red-500" : pct >= 60 ? "bg-yellow-400" : "bg-emerald-500";

  async function handleExcluir() {
    try {
      setExcluindo(true);
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/abrigos/${abrigo.id}`,
      );
      onAtualizar(); 
    } catch {
      alert("Erro ao excluir abrigo.");
      setExcluindo(false);
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl px-6 py-5 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center gap-5">
      {/* Lado esquerdo */}
      <div className="flex-1 flex flex-col gap-2">
        <h2 className="text-gray-900 font-bold text-lg">{abrigo.nome}</h2>

        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <span className="text-blue-500">
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
            </svg>
          </span>
          <span>
            {abrigo.endereco}, {abrigo.cidade}
          </span>
        </div>

        {abrigo.responsavel && (
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span className="text-blue-500">
              <svg
                width="14"
                height="14"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </span>
            <span className="font-medium text-gray-700">
              {abrigo.responsavel}
            </span>
            {abrigo.telefone && (
              <span className="text-gray-400">({abrigo.telefone})</span>
            )}
          </div>
        )}

        {abrigo.telefone && !abrigo.responsavel && (
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span>📞</span>
            <span>{abrigo.telefone}</span>
          </div>
        )}

        {/* Botões de ação */}
        <div className="flex gap-2 mt-2">
          <a
            href={`/editar/${abrigo.id}`}
            className="flex items-center gap-1.5 text-xs font-semibold
            text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3
            py-1.5 rounded-lg transition" >
            ✏️ Editar
          </a>

          {!confirmandoDelete ? (
            <button
              onClick={() => setConfirmandoDelete(true)}
              className="flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition"
            >
              🗑️ Excluir
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">Confirmar exclusão?</span>
              <button
                onClick={handleExcluir}
                disabled={excluindo}
                className="text-xs font-semibold text-white bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded-lg transition disabled:opacity-50"
              >
                {excluindo ? "Excluindo..." : "Sim"}
              </button>
              <button
                onClick={() => setConfirmandoDelete(false)}
                className="text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg transition"
              >
                Não
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Lado direito */}
      <div className="md:w-72 flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">
            Capacidade total{" "}
            <span className="font-bold text-gray-800">
              {abrigo.capacidade_total}
            </span>
          </span>
          <span
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${config.badge}`}
          >
            {config.icone} {config.texto}
          </span>
        </div>

        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${barColor}`}
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className="h-2 rounded-full bg-emerald-400"
            style={{
              width: `${Math.round((abrigo.vagas_disponiveis / abrigo.capacidade_total) * 100)}%`,
            }}
          />
        </div>

        <div className="flex justify-between items-center mt-1">
          <span
            className={`flex items-center gap-1 text-xs font-semibold ${
              abrigo.status === "aberto"
                ? "text-emerald-600"
                : abrigo.status === "lotado"
                  ? "text-red-500"
                  : "text-gray-500"
            }`}
          >
            <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
            {config.texto}
          </span>

          <div className="flex items-center gap-1.5 bg-gray-100 rounded-full px-3 py-1 text-xs font-semibold">
            <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
            <span className="text-blue-600">{abrigo.vagas_disponiveis}</span>
            <span className="text-gray-400">/</span>
            <span>{abrigo.capacidade_total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
