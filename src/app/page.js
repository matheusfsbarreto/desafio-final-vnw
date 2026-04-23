'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import Link from 'next/link'
import Header from '../components/Header'
import CardAbrigo from '../components/CardAbrigo'
import FiltroAbrigos from '../components/FiltroAbrigos'

export default function Home() {
  const [abrigos, setAbrigos]         = useState([])
  const [carregando, setCarregando]   = useState(true)
  const [erro, setErro]               = useState(null)
  const [busca, setBusca]             = useState('')
  const [statusAtivo, setStatusAtivo] = useState('')

  useEffect(() => { buscarAbrigos() }, [])

  async function buscarAbrigos() {
    try {
      setCarregando(true)
      const resposta = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/abrigos`)
      setAbrigos(resposta.data)
      setErro(null)
    } catch {
      setErro('Não foi possível carregar os abrigos. Verifique se a API está rodando.')
    } finally {
      setCarregando(false)
    }
  }

  const abrigosFiltrados = abrigos.filter(a => {
    const matchCidade = a.cidade.toLowerCase().includes(busca.toLowerCase()) ||
                        a.nome.toLowerCase().includes(busca.toLowerCase())
    const matchStatus = statusAtivo ? a.status === statusAtivo : true
    return matchCidade && matchStatus
  })

  const abrigosAbertos = abrigos.filter(a => a.status === 'aberto').length
  const totalVagas     = abrigos.reduce((acc, a) => acc + Number(a.vagas_disponiveis), 0)

  return (
    <main className="min-h-screen bg-gray-100">
      <Header />

      {/* ── HERO CENTRALIZADO ────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #dbeafe 0%, #e0f2fe 40%, #d1fae5 100%)', minHeight: '260px' }}
      >
        <div className="absolute top-[-60px] right-[-60px] w-80 h-80 bg-blue-200 opacity-30 rounded-full" />
        <div className="absolute bottom-[-40px] left-[30%] w-60 h-60 bg-emerald-200 opacity-20 rounded-full" />

        <div className="relative max-w-6xl mx-auto px-6 py-14 flex flex-col items-center text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-6">
            Encontre abrigos disponíveis perto de você
          </h1>

          <div className="relative w-full max-w-xl">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <circle cx="11" cy="11" r="8"/>
                <path strokeLinecap="round" d="m21 21-4.35-4.35"/>
              </svg>
            </span>
            <input
              type="text"
              placeholder="Digite a cidade..."
              value={busca}
              onChange={e => setBusca(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-gray-700 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 w-full max-w-xl">
            {[
              { icon: '🏠', valor: abrigos.length, label: 'Abrigos cadastrados' },
              { icon: '✅', valor: abrigosAbertos,  label: 'Abrigos abertos'     },
              { icon: '👥', valor: totalVagas,      label: 'Vagas disponíveis'   },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-2xl px-5 py-4 flex items-center gap-4 shadow-sm">
                <span className="text-2xl">{s.icon}</span>
                <div className="text-left">
                  <p className="text-2xl font-extrabold text-gray-800">{s.valor}</p>
                  <p className="text-xs text-gray-500">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LISTAGEM ─────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-10">

        <FiltroAbrigos
          busca={busca}
          onBuscaChange={setBusca}
          statusAtivo={statusAtivo}
          onStatusChange={setStatusAtivo}
        />

        {carregando && (
          <div className="text-center py-20 text-gray-400 animate-pulse text-sm">
            Carregando abrigos...
          </div>
        )}
        {erro && (
          <div className="bg-red-50 border border-red-200 text-red-500 rounded-2xl px-6 py-4 text-sm mb-4">
            {erro}
          </div>
        )}
        {!carregando && !erro && abrigosFiltrados.length === 0 && (
          <div className="text-center py-20">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-gray-400 text-sm">Nenhum abrigo encontrado.</p>
          </div>
        )}

        <div className="flex flex-col gap-4">
          {abrigosFiltrados.map(abrigo => (
            <CardAbrigo
              key={abrigo.id}
              abrigo={abrigo}
              onAtualizar={buscarAbrigos}
            />
          ))}
        </div>

      </section>

      <Link
        href="/cadastrar"
        className="fixed bottom-6 right-6 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-3 rounded-2xl shadow-lg transition text-sm flex items-center gap-2"
      >
        <span className="text-lg">+</span> Cadastrar Abrigo
      </Link>
    </main>
  )
}