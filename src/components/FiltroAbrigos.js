export default function FiltroAbrigos({ busca, onBuscaChange, statusAtivo, onStatusChange }) {

  const statusBotoes = [
    { label: 'Aberto',  value: 'aberto',  cor: 'bg-emerald-500 text-white', inativo: 'bg-white text-gray-600 border border-gray-300' },
    { label: 'Lotado',  value: 'lotado',  cor: 'bg-red-500 text-white',     inativo: 'bg-white text-gray-600 border border-gray-300' },
    { label: 'Fechado', value: 'fechado', cor: 'bg-gray-500 text-white',    inativo: 'bg-white text-gray-600 border border-gray-300' },
  ]

  return (
    <div className="flex flex-wrap items-center gap-3 mb-6">

      {statusBotoes.map(btn => (
        <button
          key={btn.value}
          onClick={() => onStatusChange(statusAtivo === btn.value ? '' : btn.value)}
          className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition ${
            statusAtivo === btn.value ? btn.cor : btn.inativo
          }`}
        >
          {statusAtivo === btn.value && (
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
            </svg>
          )}
          {btn.label}
        </button>
      ))}

      <div className="relative ml-auto">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <circle cx="11" cy="11" r="8"/>
            <path strokeLinecap="round" d="m21 21-4.35-4.35"/>
          </svg>
        </span>
        <input
          type="text"
          placeholder="Filtrar por cidade..."
          value={busca}
          onChange={e => onBuscaChange(e.target.value)}
          className="bg-white border border-gray-200 rounded-full pl-8 pr-4 py-2 text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition w-52"
        />
      </div>
    </div>
  )
}