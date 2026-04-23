import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="flex items-center gap-2">
          <div className="bg-blue-500 text-white rounded-xl p-2">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
              <circle cx="12" cy="9" r="2.5" fill="white" stroke="none"/>
            </svg>
          </div>
          <span className="font-bold text-gray-800 text-lg">SOS Abrigos</span>
        </div>

        <nav className="flex items-center gap-6">
          <Link href="/" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition">
            Início
          </Link>
          <Link href="/cadastrar" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition">
            Cadastrar Abrigo
          </Link>
          <div className="w-px h-5 bg-gray-300" />
        </nav>

      </div>
    </header>
  )
}