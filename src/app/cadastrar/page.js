'use client'

import { useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import Header from '../../components/Header'

export default function CadastrarAbrigo() {
  const router = useRouter()
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro]             = useState(null)

  const [form, setForm] = useState({
    nome: '', endereco: '', cidade: '', responsavel: '',
    telefone: '', capacidade_total: '', vagas_disponiveis: '', status: 'aberto'
  })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setErro(null)
    setCarregando(true)
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/abrigos`, {
        ...form,
        capacidade_total:  Number(form.capacidade_total),
        vagas_disponiveis: Number(form.vagas_disponiveis),
      })
      router.push('/')
    } catch (err) {
      setErro(err.response?.data?.erro || 'Erro ao cadastrar abrigo.')
    } finally {
      setCarregando(false)
    }
  }

  const campo = (label, name, type = 'text', required = false) => (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        required={required}
        className="border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  )

  return (
    <main>
      <Header />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Cadastrar novo abrigo</h2>

        {erro && (
          <div className="bg-red-50 border border-red-300 text-red-600 rounded-xl px-4 py-3 mb-4 text-sm">
            {erro}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col gap-4">
          {campo('Nome do abrigo', 'nome', 'text', true)}
          {campo('Endereço', 'endereco', 'text', true)}
          {campo('Cidade', 'cidade', 'text', true)}
          {campo('Responsável', 'responsavel')}
          {campo('Telefone', 'telefone')}
          {campo('Capacidade total', 'capacidade_total', 'number', true)}
          {campo('Vagas disponíveis', 'vagas_disponiveis', 'number', true)}

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="aberto">✅ Aberto</option>
              <option value="lotado">🔴 Lotado</option>
              <option value="fechado">⛔ Fechado</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={carregando}
            className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition disabled:opacity-50"
          >
            {carregando ? 'Cadastrando...' : 'Cadastrar Abrigo'}
          </button>
        </form>
      </div>
    </main>
  )
}