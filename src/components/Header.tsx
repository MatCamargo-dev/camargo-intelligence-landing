import { PhoneIcon } from '@heroicons/react/24/outline'

export default function Header(){
  const whatsappNumber = '5515997228231' 
  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur border-b border-primary/5 z-50">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-2 text-xl font-semibold text-primary">
          <span className="w-7 h-7 rounded-md bg-gradient-to-br from-primary to-[var(--accent)]"></span>
          <span>Camargo Intelligence</span>
        </div>
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <a href="#servicos" className="hover:underline">Serviços</a>
          <a href="#cases" className="hover:underline">Cases</a>
          <a href="#contato" className="hover:underline">Contato</a>
          <a 
            href={`https://wa.me/${whatsappNumber}`} 
            target="_blank" 
            rel="noreferrer" 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary to-[var(--accent)] text-white font-semibold shadow-md hover:shadow-lg hover:brightness-110 transition-all"
          >
            <PhoneIcon className="w-4 h-4" /> Falar via WhatsApp
          </a>
        </nav>
      </div>
    </header>
  )
}
