'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import { useRouter, useParams } from 'next/navigation'
import Header from '../../../components/Header'

export default function EditarAbrigo() {
  const router    = useRouter()
  const { id }    = useParams()
  const [carregando, setCarregando]       = useState(true)
  const [salvando, setSalvando]           = useState(false)
  const [erro, setErro]                   = useState(null)

  const [form, setForm] = useState({
    nome: '', endereco: '', cidade: '', responsavel: '',
    telefone: '', capacidade_total: '', vagas_disponiveis: '', status: 'aberto'
  })

 
  useEffect(() => {
    async function carregarAbrigo() {
      try {
        const resposta = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/abrigos/${id}`)
        setForm(resposta.data)
      } catch {
        setErro('Não foi possível carregar os dados do abrigo.')
      } finally {
        setCarregando(false)
      }
    }
    if (id) carregarAbrigo()
  }, [id])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setErro(null)
    setSalvando(true)
    try {
      await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/abrigos/${id}`, {
        vagas_disponiveis: Number(form.vagas_disponiveis),
        status: form.status,
      })
      router.push('/')
    } catch (err) {
      setErro(err.response?.data?.erro || 'Erro ao atualizar abrigo.')
    } finally {
      setSalvando(false)
    }
  }

  const inputClass    = "border border-gray-300 text-gray-800 placeholder-gray-400 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition w-full bg-white"
  const inputDisabled = "border border-gray-200 text-gray-400 rounded-xl px-4 py-2.5 text-sm w-full bg-gray-50 cursor-not-allowed"
  const labelClass    = "text-sm font-medium text-gray-700 mb-1 block"

  if (carregando) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Header />
        <div className="text-center py-20 text-gray-400 animate-pulse">Carregando dados...</div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-2xl mx-auto px-6 py-12">

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Editar Abrigo</h2>
          <p className="text-gray-500 text-sm">
            Os campos em cinza não podem ser alterados. Você pode atualizar as vagas e o status.
          </p>
        </div>

        {erro && (
          <div className="bg-red-50 border border-red-200 text-red-500 rounded-xl px-5 py-3 mb-6 text-sm">
            {erro}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-5 shadow-sm">

          {/* Campos somente leitura */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Nome do abrigo</label>
              <input value={form.nome} disabled className={inputDisabled} />
            </div>
            <div>
              <label className={labelClass}>Cidade</label>
              <input value={form.cidade} disabled className={inputDisabled} />
            </div>
          </div>

          <div>
            <label className={labelClass}>Endereço</label>
            <input value={form.endereco} disabled className={inputDisabled} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Responsável</label>
              <input value={form.responsavel || '—'} disabled className={inputDisabled} />
            </div>
            <div>
              <label className={labelClass}>Telefone</label>
              <input value={form.telefone || '—'} disabled className={inputDisabled} />
            </div>
          </div>

          <div>
            <label className={labelClass}>Capacidade total</label>
            <input value={form.capacidade_total} disabled className={inputDisabled} />
          </div>

          {/* Campos editáveis */}
          <div className="border-t border-gray-100 pt-5">
            <p className="text-sm font-semibold text-gray-700 mb-4">✏️ Campos editáveis</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>
                  Vagas disponíveis <span className="text-red-400">*</span>
                </label>
                <input
                  type="number"
                  name="vagas_disponiveis"
                  value={form.vagas_disponiveis}
                  onChange={handleChange}
                  required
                  min={0}
                  max={form.capacidade_total}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Status <span className="text-red-400">*</span></label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="aberto">✅ Aberto</option>
                  <option value="lotado">🔴 Lotado</option>
                  <option value="fechado">⛔ Fechado</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => router.push('/')}
              className="flex-1 border border-gray-300 hover:border-gray-400 text-gray-600 font-semibold py-3 rounded-xl transition text-sm"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={salvando}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition text-sm disabled:opacity-50"
            >
              {salvando ? 'Salvando...' : 'Salvar Alterações'}
            </button>
          </div>

        </form>
      </div>
    </main>
  )
}